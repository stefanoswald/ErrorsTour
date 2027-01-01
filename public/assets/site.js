// Sends the booking form without leaving the page, and keeps one video playing at a time.
(function () {
  var form = document.getElementById('booking');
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
          note.textContent = 'Thank you. Your message is on its way to Lygia.';
        });
      }).catch(function () {
        note.textContent = 'That did not go through. Please email LygiaWay@gmail.com instead.';
      }).then(function () { button.disabled = false; });
    });
  }
  var videos = Array.prototype.slice.call(document.querySelectorAll('video'));
  videos.forEach(function (video) {
    video.addEventListener('play', function () {
      videos.forEach(function (other) { if (other !== video) other.pause(); });
    });
  });
})();
