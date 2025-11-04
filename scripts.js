document.addEventListener('DOMContentLoaded', () => {
  const ctaButtons = document.querySelectorAll('[data-track]');
  ctaButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      window.dispatchEvent(new CustomEvent('procura:track', {
        detail: {
          event: 'cta_click',
          label: btn.dataset.track,
          timestamp: new Date().toISOString()
        }
      }));
    });
  });

  const leadForm = document.querySelector('.lead-form');
  if (!leadForm) return;

  const successMessage = leadForm.querySelector('.success-message');

  leadForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const formData = new FormData(leadForm);
    window.dispatchEvent(new CustomEvent('procura:track', {
      detail: {
        event: 'lead_form_submit',
        timestamp: new Date().toISOString(),
        payload: Object.fromEntries(formData.entries())
      }
    }));
    if (successMessage) {
      successMessage.hidden = false;
    }
    leadForm.reset();
  });
});
