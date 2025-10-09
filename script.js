document.addEventListener("DOMContentLoaded", () => {
  const feedbackForm = document.getElementById('feedbackForm');
  const thankYouMsg = document.getElementById('thankYouMsg');

  feedbackForm.addEventListener('submit', e => {
    e.preventDefault();
    thankYouMsg.style.display = 'block';
    feedbackForm.reset();
  });
});
