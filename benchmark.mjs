// Run with node benchmark.mjs. All results describe the fictional grid only.
import assert from 'node:assert/strict'
import { dispatch, lane, simulate } from './engine.mjs'

const { robots, limit } = simulate({ bay: 4 })
const protectedCells = new Set(robots.flatMap(r => [r.start.join(','), r.goal.join(',')]))
const orders = ['123', '132', '213', '231', '312', '321']
const rows = []
for (let x = 0; x <= 16; x++) {
  for (let y = 1; y <= 7; y++) {
    if (!lane(x, y) || protectedCells.has(x + ',' + y)) continue
    const walkable = (u, v) => lane(u, v) && (u !== x || v !== y)
    const row = { x, y, best: null }
    for (const order of orders) {
      const jobs = Array.from(order, digit => robots[Number(digit) - 1])
      const result = dispatch(jobs, walkable, limit)
      const finished = result.every(r => r.arrival !== null)
      const last = finished ? Math.max(...result.map(r => r.arrival)) : null
      row[order] = last
      if (finished && (row.best === null || last < row.best)) row.best = last
    }
    rows.push(row)
  }
}
assert.equal(rows.length, 65)
if (process.argv.includes('--csv')) {
  console.log(['x', 'y', ...orders, 'best'].join(','))
  for (const row of rows) {
    console.log([row.x, row.y, ...orders.map(order => row[order]), row.best].join(','))
  }
} else {
  console.log('Bay 04 · one closed lane cell · 40 simulated seconds')
  console.log('Digits give dispatch order. Best selects the fastest complete run per closure.')
  console.table([...orders, 'best'].map(order => {
    const completed = rows.filter(row => row[order] !== null)
    const times = completed.map(row => row[order])
    return {
      order,
      complete: completed.length,
      incomplete: rows.length - completed.length,
      'slowest complete run (s)': times.length ? Math.max(...times) : '—'
    }
  }))
}
