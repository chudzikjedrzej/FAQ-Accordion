const buttons = document.querySelectorAll('.faq-question');

buttons.forEach((btn) => {
  btn.addEventListener('click', () => {

    const expanded = btn.getAttribute('aria-expanded') === 'true';
    const answerId = btn.getAttribute('aria-controls');
    const answer = document.getElementById(answerId);

    // toggle current
    btn.setAttribute('aria-expanded', !expanded);
    answer.classList.toggle('hidden');

  });
});