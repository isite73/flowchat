// ===== Integrations page logic =====
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('[data-reveal]').forEach(btn => {
    btn.addEventListener('click', () => {
      const input = document.getElementById(btn.dataset.reveal);
      if(input.type === 'password'){
        input.type = 'text';
        btn.textContent = 'Hide';
      } else {
        input.type = 'password';
        btn.textContent = 'Show';
      }
    });
  });

  const copyBtn = document.getElementById('copyWebhook');
  if(copyBtn){
    copyBtn.addEventListener('click', () => {
      const input = document.getElementById('webhookUrl');
      navigator.clipboard.writeText(input.value).then(() => {
        const original = copyBtn.textContent;
        copyBtn.textContent = 'Copied!';
        setTimeout(() => { copyBtn.textContent = original; }, 1500);
      });
    });
  }
});
