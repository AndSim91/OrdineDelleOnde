import assert from 'node:assert/strict'
import { test } from 'node:test'
import { callbackDraft } from '../src/callback.ts'

test('la bozza richiede nome, numero valido e presa visione della nota', () => {
  for (const name of ['', '  ', '123']) {
    assert.equal(callbackDraft(name, '3330000000', true).mailto, null)
  }
  for (const phone of ['', '123456', '0123456789012345', '1234567abc', '++391234567', '1234567\nBcc: altro']) {
    assert.equal(callbackDraft('Ada', phone, true).mailto, null)
  }
  assert.equal(callbackDraft('Ada', '3330000000', false).mailto, null)
})

test('nome e telefono restano solo nel corpo del messaggio per la scuola', () => {
  const name = "Zoë D’Amico & Co. #1?bcc=test"
  const phone = '+39 (010) 000-0000'
  const draft = callbackDraft('  ' + name, phone, true)
  const url = new URL(draft.mailto)
  assert.equal(url.protocol, 'mailto:')
  assert.equal(url.pathname, 'genova@ludosport.net')
  assert.deepEqual([...url.searchParams.keys()], ['subject', 'body'])
  assert.match(url.searchParams.get('subject'), /LudoSport Genova/)
  assert.equal(url.searchParams.get('body'), draft.body)
  assert.ok(draft.body.includes(name))
  assert.ok(draft.body.includes(phone))
  assert.equal(url.hash, '')
})
