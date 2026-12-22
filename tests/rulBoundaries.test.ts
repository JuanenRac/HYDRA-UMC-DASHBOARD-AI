// =============================================================================
// HYDRA-UMC-DASHBOARD-AI - Boundary and failure tests of the RUL helpers: rulBoundaries.test.ts
// Copyright (C) 2026 JuanenRac (Electro Hobby 3D) <electrohobby3d@gmail.com>
// GPL-3.0-or-later - see LICENSE
// =============================================================================
// Deterministic: pure functions only, no network, no clock, no timers.

import { describe, expect, it } from 'vitest'
import { MAX_RUL_POINTS, RUL_DEFAULTS, readRulConfig } from '../src/lib/rulConfig'
import { formatDays, rulLevel, toRulPoints } from '../src/lib/rul'
import { isFramed, postHeight } from '../src/lib/embed'
import type { RulEstimate } from '../src/api/rulClient'
import type { DatalakePoint } from '../src/api/datalakeClient'

const estimate = (extra: Partial<RulEstimate>): RulEstimate => ({
  status: 'estimated',
  points: 10,
  slopePerDay: 0.1,
  currentValue: 0.5,
  daysToLimit: 20,
  daysLow: 20,
  daysHigh: 30,
  ...extra,
})

const sample = (timestamp: number, value: number): DatalakePoint => ({ sourceId: 's', kind: 'k', field: 'f', timestamp, value })

describe('readRulConfig limits', () => {
  it('accepts the exact upper bounds and refuses one step beyond them', () => {
    expect(readRulConfig({ VITE_RUL_POINTS: String(MAX_RUL_POINTS) }, '/a').points).toBe(MAX_RUL_POINTS)
    expect(readRulConfig({ VITE_RUL_POINTS: String(MAX_RUL_POINTS + 1) }, '/a').points).toBe(RUL_DEFAULTS.points)
    expect(readRulConfig({ VITE_RUL_TIMEOUT_MS: '60000' }, '/a').timeoutMs).toBe(60_000)
    expect(readRulConfig({ VITE_RUL_TIMEOUT_MS: '60001' }, '/a').timeoutMs).toBe(RUL_DEFAULTS.timeoutMs)
  })

  it('rounds fractional counts down', () => {
    expect(readRulConfig({ VITE_RUL_POINTS: '12.9' }, '/a').points).toBe(12)
    expect(readRulConfig({ VITE_RUL_TIMEOUT_MS: '1500.7' }, '/a').timeoutMs).toBe(1500)
  })

  it('falls back on blank, infinite, not-a-number and negative numbers', () => {
    for (const raw of ['', '   ', 'Infinity', '-Infinity', 'NaN', 'abc', '-1', '0']) {
      const c = readRulConfig({ VITE_RUL_LIMIT: raw, VITE_RUL_WARN_DAYS: raw, VITE_RUL_CRITICAL_DAYS: raw }, '/a')
      expect(c.limit).toBe(RUL_DEFAULTS.limit)
      expect(c.warnDays).toBe(RUL_DEFAULTS.warnDays)
      expect(c.criticalDays).toBe(RUL_DEFAULTS.criticalDays)
    }
  })

  it('trims the text values and falls back when they are blank', () => {
    const c = readRulConfig({ VITE_RUL_SOURCE_ID: '  pump-3  ', VITE_RUL_KIND: '   ', VITE_RUL_FIELD: '', VITE_RUL_URL: '  ' }, '/api/anomaly')
    expect(c.sourceId).toBe('pump-3')
    expect(c.kind).toBe(RUL_DEFAULTS.kind)
    expect(c.field).toBe(RUL_DEFAULTS.field)
    expect(c.detectorUrl).toBe('/api/anomaly')
  })

  it('keeps the critical threshold equal to the warning one when they match and when the warning is lowered', () => {
    expect(readRulConfig({ VITE_RUL_WARN_DAYS: '7', VITE_RUL_CRITICAL_DAYS: '7' }, '/a').criticalDays).toBe(7)
    // the default critical (7) is above a warning of 3: the order of the levels still holds
    const c = readRulConfig({ VITE_RUL_WARN_DAYS: '3' }, '/a')
    expect(c.warnDays).toBe(3)
    expect(c.criticalDays).toBe(3)
  })

  it('does not change the environment it reads', () => {
    const env = Object.freeze({ VITE_RUL_ENABLED: 'true', VITE_RUL_POINTS: '50' })
    expect(readRulConfig(env, '/a').points).toBe(50)
    expect(env).toEqual({ VITE_RUL_ENABLED: 'true', VITE_RUL_POINTS: '50' })
  })
})

describe('rulLevel boundaries', () => {
  it('treats the thresholds as inclusive', () => {
    expect(rulLevel(estimate({ daysLow: 7 }), 30, 7)).toBe('critical')
    expect(rulLevel(estimate({ daysLow: 7.0001 }), 30, 7)).toBe('warning')
    expect(rulLevel(estimate({ daysLow: 30 }), 30, 7)).toBe('warning')
    expect(rulLevel(estimate({ daysLow: 30.0001 }), 30, 7)).toBe('ok')
  })

  it('uses the median when the earliest day is missing, and raises nothing when both are missing', () => {
    expect(rulLevel(estimate({ daysLow: null, daysToLimit: 3 }), 30, 7)).toBe('critical')
    expect(rulLevel(estimate({ daysLow: null, daysToLimit: null }), 30, 7)).toBe('none')
  })

  it('lets the earliest day win over a comfortable median', () => {
    expect(rulLevel(estimate({ daysLow: 2, daysToLimit: 90, daysHigh: 200 }), 30, 7)).toBe('critical')
  })

  it('keeps a part that is already past its limit critical whatever the numbers say', () => {
    expect(rulLevel(estimate({ status: 'limit_reached', daysLow: null, daysToLimit: null }), 30, 7)).toBe('critical')
  })

  it('treats a zero or negative earliest day as critical', () => {
    expect(rulLevel(estimate({ daysLow: 0 }), 30, 7)).toBe('critical')
    expect(rulLevel(estimate({ daysLow: -1 }), 30, 7)).toBe('critical')
  })
})

describe('toRulPoints failures', () => {
  it('gives an empty list for no samples and for a count of zero or less', () => {
    expect(toRulPoints([], 10)).toEqual([])
    expect(toRulPoints([sample(1000, 1)], 0)).toEqual([])
    expect(toRulPoints([sample(1000, 1)], -5)).toEqual([])
    expect(toRulPoints([sample(1000, 1)], Number.NaN)).toEqual([])
  })

  it('drops every non-finite timestamp or value', () => {
    const out = toRulPoints(
      [sample(Number.NaN, 1), sample(1000, Number.POSITIVE_INFINITY), sample(Number.NEGATIVE_INFINITY, 2), sample(2000, 3)],
      10,
    )
    expect(out).toEqual([{ t: 2, score: 3 }])
  })

  it('keeps exactly the newest samples when the count equals and when it is below the list length', () => {
    const list = [sample(3000, 3), sample(1000, 1), sample(2000, 2)]
    expect(toRulPoints(list, 3).map((p) => p.score)).toEqual([1, 2, 3])
    expect(toRulPoints(list, 2).map((p) => p.score)).toEqual([2, 3])
    expect(toRulPoints(list, 99).map((p) => p.score)).toEqual([1, 2, 3])
  })

  it('does not reorder or change the list it was given', () => {
    const list = [sample(2000, 2), sample(1000, 1)]
    const copy = list.map((s) => ({ ...s }))
    toRulPoints(list, 5)
    expect(list).toEqual(copy)
  })

  it('keeps equal timestamps in their original order', () => {
    const out = toRulPoints([sample(1000, 7), sample(1000, 8)], 5)
    expect(out.map((p) => p.score)).toEqual([7, 8])
  })
})

describe('formatDays boundaries', () => {
  it('switches from one decimal to whole days at ten', () => {
    expect(formatDays(9.94)).toBe('9.9')
    expect(formatDays(10)).toBe('10')
    expect(formatDays(10.5)).toBe('11')
    expect(formatDays(0)).toBe('0.0')
  })
})

describe('embed against hostile frames', () => {
  it('reports a frame when comparing the parent throws', () => {
    const hostile = {
      get parent(): Window {
        throw new Error('cross-origin')
      },
      self: {} as Window,
    }
    expect(isFramed(hostile as unknown as Pick<Window, 'parent' | 'self'>)).toBe(true)
  })

  it('accepts the upper height bound and refuses one beyond it', () => {
    const sent: unknown[] = []
    const parent = { postMessage: (m: unknown, origin: string) => sent.push([m, origin]) }
    const win = { parent, self: {}, location: { origin: 'http://page' } } as unknown as Pick<Window, 'parent' | 'self' | 'location'>
    expect(postHeight(100_000, win)).toBe(true)
    expect(postHeight(100_001, win)).toBe(false)
    expect(sent).toHaveLength(1)
  })

  it('rounds a fractional height up and sends it only to the origin of the page', () => {
    const sent: Array<[unknown, string]> = []
    const parent = { postMessage: (m: unknown, origin: string) => sent.push([m, origin]) }
    const win = { parent, self: {}, location: { origin: 'http://page' } } as unknown as Pick<Window, 'parent' | 'self' | 'location'>
    expect(postHeight(0.2, win)).toBe(true)
    expect(sent[0][1]).toBe('http://page')
    expect(sent[0][0]).toEqual({ type: 'hydra-dashboard-ai:height', height: 1 })
  })
})
