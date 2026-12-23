'use strict'
const draft = document.querySelector('#draft')
const message = document.querySelector('#message')
const base = draft.getAttribute('href')
function updateDraft() {
  const text = message.value.trim()
  draft.setAttribute('href', base + (text ? '&body=' + encodeURIComponent(text) : ''))
}
message.addEventListener('input', updateDraft)
draft.addEventListener('click', updateDraft)
