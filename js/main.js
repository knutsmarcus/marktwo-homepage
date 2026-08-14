const siteHeader = document.getElementById('site-header');
const onHeaderScroll = () => {
  siteHeader.classList.toggle('is-scrolled', window.scrollY > 60);
};
window.addEventListener('scroll', onHeaderScroll, { passive: true });
onHeaderScroll();

const form = document.getElementById('contact-form');
const status = document.getElementById('form-status');

form.addEventListener('submit', async (event) => {
  event.preventDefault();

  const formData = new FormData(form);

  if (formData.get('botcheck')) {
    return;
  }

  status.textContent = 'Sending…';
  status.className = 'form-status';

  try {
    const response = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: { Accept: 'application/json' },
      body: formData,
    });
    const result = await response.json();

    if (result.success) {
      status.textContent = "Thanks — we'll get back to you soon.";
      status.className = 'form-status success';
      form.reset();
    } else {
      status.textContent = "Something went wrong. Please try again or reach us via LinkedIn (see the Team section).";
      status.className = 'form-status error';
    }
  } catch (error) {
    status.textContent = "Something went wrong. Please try again or reach us via LinkedIn (see the Team section).";
    status.className = 'form-status error';
  }
});
