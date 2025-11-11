// Prevent form submission if invalid
document.getElementById('signup').addEventListener('submit', (e) => {
    if (!e.target.checkValidity()) {
      e.preventDefault();
      const firstInvalid = e.target.querySelector(':invalid');
      if (firstInvalid) firstInvalid.focus();
    }
  });
  