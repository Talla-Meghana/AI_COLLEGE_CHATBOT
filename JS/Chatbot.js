// --- Get DOM elements ---
const chatBox = document.getElementById('chat-box');
const userInput = document.getElementById('userInput');
const sendBtn = document.getElementById('sendBtn');
const languageSelector = document.getElementById('language-selector');

// --- Check if user is logged in ---
const usn = localStorage.getItem("loggedInUSN");
if (!usn) {
  alert("Please log in first!");
  window.location.href = "login.html";
}

// --- Load chat history ---
let chatHistory = JSON.parse(localStorage.getItem('chatHistory')) || [];

// --- Render chat messages ---
function renderChat() {
  chatBox.innerHTML = '';
  chatHistory.forEach(msg => {
    const div = document.createElement('div');
    div.className = msg.sender === 'user' ? 'user-message' : 'bot-message';
    div.textContent = msg.text;
    chatBox.appendChild(div);
  });
  chatBox.scrollTop = chatBox.scrollHeight;
}

// --- Send message to backend ---
sendBtn.addEventListener('click', async () => {
  const message = userInput.value.trim();
  if (!message) return;

  chatHistory.push({ sender: 'user', text: message });
  renderChat();

  try {
    const response = await fetch('http://127.0.0.1:5000/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        message,
        lang: languageSelector.value,
        usn   // ✅ sending logged-in USN
      })
    });

    const data = await response.json();
    chatHistory.push({ sender: 'bot', text: data.reply });
    localStorage.setItem('chatHistory', JSON.stringify(chatHistory));
    renderChat();
    userInput.value = '';
  } catch (error) {
    console.error('Chat error:', error);
    alert("Server error. Please try again later.");
  }
});

renderChat();

