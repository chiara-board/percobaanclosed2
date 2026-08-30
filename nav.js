/* Simple smart-animate-ish page transition + back navigation helper. */

function goToPage(url, originEl) {
  var stage = document.querySelector('.stage');
  if (originEl) originEl.style.pointerEvents = 'none';
  if (stage) {
    stage.style.transition = 'opacity 260ms ease, transform 260ms cubic-bezier(.4,0,1,1)';
    stage.style.opacity = '0';
    stage.style.transform = 'translateY(-10px) scale(.98)';
  }
  setTimeout(function () {
    window.location.href = url;
  }, 220);
}

document.addEventListener('DOMContentLoaded', function () {
  var back = document.querySelector('.back-btn[data-href]');
  if (back) {
    back.addEventListener('click', function () {
      goToPage(back.getAttribute('data-href'));
    });
  }
});