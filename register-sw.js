// Starts CastleDaddy's offline worker (WEB-2) and offers a new version when one has been fetched.
(function () {
  if (!('serviceWorker' in navigator)) return
  if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(function () {})
  var reloading = false
  navigator.serviceWorker.addEventListener('controllerchange', function () {
    if (reloading) return
    reloading = true
    location.reload()
  })
  function offer(worker) {
    if (document.getElementById('cd-update')) return
    var bar = document.createElement('div')
    bar.id = 'cd-update'
    bar.className = 'update-note'
    bar.setAttribute('role', 'status')
    var text = document.createElement('span')
    text.textContent = 'A new version of CastleDaddy is ready.'
    var go = document.createElement('button')
    go.textContent = 'Reload'
    go.onclick = function () { worker.postMessage('skip-waiting') }
    var later = document.createElement('button')
    later.textContent = 'Later'
    later.onclick = function () { bar.remove() }
    bar.append(text, go, later)
    document.body.appendChild(bar)
  }
  navigator.serviceWorker.register('./sw.js').then(function (reg) {
    if (reg.waiting && navigator.serviceWorker.controller) offer(reg.waiting)
    reg.addEventListener('updatefound', function () {
      var w = reg.installing
      if (!w) return
      w.addEventListener('statechange', function () {
        if (w.state === 'installed' && navigator.serviceWorker.controller) offer(w)
      })
    })
  }).catch(function () {})
})()
