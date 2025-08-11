// public/js/application.js
document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('jobApplication');
  const message = document.getElementById('status-message');

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const formData = new FormData(form);

    message.style.color = '#d4af37';
    message.textContent = 'Sending...';

    try {
      const url = `${window.location.origin}/api/applications`;
      console.log('📤 Sending to:', url);

      const response = await fetch(url, {
        method: 'POST',
        body: formData
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      const result = await response.json();
      message.style.color = 'lightgreen';
      message.textContent = `✅ ${result.message}`;
      form.reset();
    } catch (err) {
      console.error('Frontend Error:', err);
      message.style.color = '#ff6b6b';
      message.textContent = `❌ Network error: ${err.message}`;
    }
  });
});