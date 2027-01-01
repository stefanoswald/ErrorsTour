(function () {
  var doc = document;
  var still = window.matchMedia('(prefers-reduced-motion: reduce)');
  var phone = window.matchMedia('(max-width: 760px)');
  doc.documentElement.classList.add('js');

  // The strand of beads: pick a color, see that part of the show.
  var strand = doc.querySelector('.strand-in');
  var tabs = [].slice.call(doc.querySelectorAll('.strand-in button'));
  var segs = [].slice.call(doc.querySelectorAll('.seg'));
  var parts = [].slice.call(doc.querySelectorAll('.part'));
  var inView = false;

  function current() {
    return tabs.findIndex(function (t) { return t.getAttribute('aria-selected') === 'true'; });
  }
  function play(video) {
    if (still.matches) { video.controls = true; return; }
    var p = video.play();
    if (p && p.catch) p.catch(function () { video.controls = true; });
  }
  function pick(i, focus) {
    tabs.forEach(function (t, n) {
      t.setAttribute('aria-selected', n === i ? 'true' : 'false');
      t.tabIndex = n === i ? 0 : -1;
      segs[n].classList.toggle('on', n === i);
      parts[n].classList.toggle('on', n === i);
      if (n !== i && !phone.matches) parts[n].querySelector('video').pause();
    });
    strand.setAttribute('data-on', i);
    if (focus) tabs[i].focus();
    if (inView && !phone.matches) play(parts[i].querySelector('video'));
  }
  tabs.forEach(function (t, i) {
    t.addEventListener('click', function () { pick(i); });
    t.addEventListener('mouseenter', function () { segs[i].classList.add('hot'); });
    t.addEventListener('mouseleave', function () { segs[i].classList.remove('hot'); });
    t.addEventListener('keydown', function (e) {
      var to = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 }[e.key];
      if (to === undefined) return;
      e.preventDefault();
      pick((to + tabs.length) % tabs.length, true);
    });
  });
  doc.querySelector('.next button').addEventListener('click', function () { pick((current() + 1) % tabs.length); });
  parts.forEach(function (p, i) { p.setAttribute('aria-labelledby', 't' + i); });
  pick(0);

  // The short clips only run while they are on screen.
  if ('IntersectionObserver' in window) {
    var box = doc.querySelector('.parts');
    new IntersectionObserver(function (seen) {
      inView = seen[0].isIntersecting;
      if (phone.matches) return;
      var v = parts[current()].querySelector('video');
      if (inView) play(v); else v.pause();
    }, { threshold: 0.25 }).observe(box);
    var each = new IntersectionObserver(function (seen) {
      if (!phone.matches) return;
      seen.forEach(function (s) { if (s.isIntersecting) play(s.target); else s.target.pause(); });
    }, { threshold: 0.6 });
    parts.forEach(function (p) { each.observe(p.querySelector('video')); });
  }

  // One video with sound at a time.
  var loud = [].slice.call(doc.querySelectorAll('.reel video, .clips video'));
  loud.forEach(function (v) {
    v.addEventListener('play', function () { loud.forEach(function (o) { if (o !== v) o.pause(); }); });
  });

  // Copy the bio.
  var copy = doc.querySelector('.copy');
  if (copy && navigator.clipboard) {
    copy.hidden = false;
    copy.addEventListener('click', function () {
      var said = doc.querySelector('.copied');
      navigator.clipboard.writeText(doc.getElementById('blurb').textContent.trim()).then(function () {
        said.textContent = 'Copied.';
      }, function () { said.textContent = 'Select the text above to copy it.'; });
    });
  }

  // Send the form without leaving the page.
  var form = doc.getElementById('booking');
  if (form && window.fetch) {
    var note = form.querySelector('.form-note');
    var button = form.querySelector('button');
    form.addEventListener('submit', function (event) {
      event.preventDefault();
      button.disabled = true;
      note.textContent = 'Sending...';
      var data = new FormData(form);
      data.append('_replyto', data.get('email'));
      fetch(form.action.replace('formsubmit.co/', 'formsubmit.co/ajax/'), {
        method: 'POST', body: data, headers: { Accept: 'application/json' }
      }).then(function (res) {
        return res.json().catch(function () { return {}; }).then(function (body) {
          if (!res.ok || String(body.success) === 'false') throw new Error('not sent');
          form.reset();
          note.textContent = 'Sent to Lygia. Thank you.';
        });
      }).catch(function () {
        note.textContent = 'That did not go through. Please email LygiaWay@gmail.com or call 863-306-5414.';
      }).then(function () { button.disabled = false; });
    });
  }
})();
