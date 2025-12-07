document.getElementById('loginForm').addEventListener('submit', function(e) {
  e.preventDefault();
  const usn = document.getElementById('usn').value;
  const password = document.getElementById('password').value;
  if (usn && password) {
    alert('Login successful!');
    window.location.href = 'chatbot.html';
  } else {
    alert('Please fill in all fields.');
  }
});
