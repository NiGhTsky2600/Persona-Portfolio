document.addEventListener('DOMContentLoaded', () => {
  const roleText = document.getElementById('role-text');
  const form = document.getElementById('ContactForm');
  const formMsg = document.getElementById('formMsg');

  if (roleText) {
    const text = roleText.textContent.trim();
    roleText.textContent = '';

    let index = 0;

    function typeWriter() {
      if (index < text.length) {
        roleText.textContent += text.charAt(index);
        index++;
        setTimeout(typeWriter, 40);
      }
    }

    typeWriter();
  }

  if (form && formMsg) {
    form.addEventListener('submit', (event) => {
      event.preventDefault();

      const name = form.querySelector('input[name="name"]');
      const email = form.querySelector('input[name="email"]');
      const message = form.querySelector('textarea[name="message"]');

      if (!name || !email || !message) {
        formMsg.textContent = 'Please complete all fields.';
        return;
      }

      const isNameValid = name.value.trim().length > 1;
      const isEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim());
      const isMessageValid = message.value.trim().length > 5;

      if (!isNameValid || !isEmailValid || !isMessageValid) {
        formMsg.textContent = 'Please enter a valid name, email, and message.';
        formMsg.style.color = '#ff9f43';
        return;
      }

      formMsg.textContent = 'Message sent successfully!';
      formMsg.style.color = '#00ff88';
      form.reset();
    });
  }
});
