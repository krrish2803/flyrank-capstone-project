document.getElementById('settingsForm').addEventListener('submit', function(e) {
  e.preventDefault();
  const name = document.getElementById('name').value;
  const email = document.getElementById('email').value;
  const age = document.getElementById('age').value;

  if (!name || !email) {
    document.getElementById('message').textContent = 'Please fill in all required fields.';
    return;
  }

  document.getElementById('message').textContent = 'Settings saved successfully!';
});
