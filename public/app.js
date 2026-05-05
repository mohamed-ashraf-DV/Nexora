const forms = document.querySelectorAll('[data-inquiry-form]');

forms.forEach(form => {
  const endpoint = form.dataset.endpoint;
  const status = form.querySelector('[data-form-status]');

  form.addEventListener('submit', async event => {
    event.preventDefault();
    status.textContent = 'Sending...';
    status.className = 'form-status is-loading';

    const payload = Object.fromEntries(new FormData(form).entries());

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const result = await response.json();

      if (!response.ok || !result.ok) {
        throw new Error(result.error || 'Unable to submit request.');
      }

      form.reset();
      status.textContent = result.message;
      status.className = 'form-status is-success';
    } catch (error) {
      status.textContent = error.message;
      status.className = 'form-status is-error';
    }
  });
});

document.querySelectorAll('[data-scroll]').forEach(button => {
  button.addEventListener('click', () => {
    document.querySelector(button.dataset.scroll)?.scrollIntoView({ behavior: 'smooth' });
  });
});
