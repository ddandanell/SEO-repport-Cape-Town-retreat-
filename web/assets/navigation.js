// New documents (including a logo click) always open at the top, rather than
// restoring the scroll offset of a previous visit. Keep deliberate section links.
(() => {
  history.scrollRestoration = 'manual'

  function startAtTop() {
    if (!location.hash) window.scrollTo({top:0, left:0, behavior:'instant'})
  }

  startAtTop()
  window.addEventListener('pageshow', startAtTop)
})()
