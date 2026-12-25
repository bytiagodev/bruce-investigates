import test from 'node:test'
import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import spreads from '../src/data/spreads.js'
import text from '../src/data/text.js'
import pageLayout from '../src/utils/layout.js'

const LANGUAGES = ['en', 'pt']

test('every spread has its picture, its words and a description in both languages', () => {
  for (const spread of spreads) {
    assert.ok(existsSync(new URL(`../public/${spread.image}`, import.meta.url)), spread.image)
    for (const language of LANGUAGES) {
      assert.ok(spread[language].length > 0, `spread ${spread.id} has no ${language} words`)
      assert.ok(spread.alt[language], `spread ${spread.id} has no ${language} description`)
    }
    assert.equal(spread.en.length, spread.pt.length, `spread ${spread.id} has a line missing`)
  }
})

test('every line ends with punctuation', () => {
  for (const spread of spreads) {
    for (const line of LANGUAGES.flatMap((language) => spread[language])) {
      assert.match(line, /[.?!:,…]$/, `spread ${spread.id}: "${line}"`)
    }
  }
})

test('both languages have the same buttons and labels', () => {
  assert.deepEqual(Object.keys(text.en), Object.keys(text.pt))
})

test('the book and its controls fit common windows', () => {
  const windows = [
    [320, 568], [360, 640], [390, 844], [430, 932], [568, 320], [844, 390],
    [768, 1024], [1024, 768], [1280, 720], [1440, 900], [1920, 1080], [2560, 1300],
  ]
  for (const [width, height] of windows) {
    const page = pageLayout(width, height)
    // Two rows of controls on a phone, one everywhere else.
    const controls = page.kind === 'phone' ? 110 : 60
    assert.ok(page.width <= width, `${width}x${height} is too wide`)
    assert.ok(page.height + controls <= height, `${width}x${height} is too tall`)
    assert.ok(page.text >= 16, `${width}x${height} has small text`)
  }
})

test('a phone held sideways puts the words beside the picture', () => {
  assert.equal(pageLayout(844, 390).kind, 'side')
  assert.equal(pageLayout(390, 844).kind, 'phone')
  assert.equal(pageLayout(1440, 900).kind, 'wide')
})
