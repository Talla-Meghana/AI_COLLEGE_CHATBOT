document.getElementById('registerForm').addEventListener('submit', async function (e) {
  e.preventDefault();

  const name = document.getElementById('name').value.trim();
  const usn = document.getElementById('usn').value.trim();
  const email = document.getElementById('email').value.trim();
  const password = document.getElementById('password').value;
  const confirm = document.getElementById('confirmPassword').value;

  // Check if passwords match
  if (password !== confirm) {
    alert('Passwords do not match.');
    return;
  }

  try {
    // Send data to Flask backend
    const response = await fetch('http://127.0.0.1:5000/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, usn, email, password })
    });

    const data = await response.json();

    if (response.ok && data.status === 'success') {
      alert('Registration successful!');
      // ✅ Redirect to chatbot page after successful registration
      window.location.href = 'chatbot.html';
    } else {
      alert(data.message || 'Registration failed. Please try again.');
    }

  } catch (error) {
    console.error('Error:', error);
    alert('Server error. Please try again later.');
  }
});
