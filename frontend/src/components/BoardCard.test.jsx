import { readFileSync } from 'node:fs'
import { renderToStaticMarkup } from 'react-dom/server'
import { expect, test } from 'vitest'
import BoardCard from './BoardCard.jsx'

const sample = JSON.parse(readFileSync(new URL('../../../backend/samples/tonight.sample.json', import.meta.url)))

// The card must never be blank: days-old data still shows a time, labelled as an estimate.
test('old data shows an estimated time, not an empty card', () => {
  const html = renderToStaticMarkup(
    <BoardCard lens="tonight" hours={sample.hours} best={null} stretch={null} tonightsCalmest={false} selected={0} base={sample.now} now={Date.parse('2026-10-20T15:00:00-04:00')} />,
  )
  expect(html).toContain('3 AM')
  expect(html).toContain('Estimate · based on the night of Oct 14')
  expect(html).not.toContain('Add to calendar')
})
