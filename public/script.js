const form = document.getElementById('chat-form');
const input = document.getElementById('user-input');
const chatBox = document.getElementById('chat-box');
const API_URL = '/api/chat';
 
form.addEventListener('submit', async function (e) {
  e.preventDefault();
 
  const userMessage = input.value.trim();
  if (!userMessage) return;
 
  appendMessage('user', userMessage);
  input.value = '';
 
  const thinkingMessage = appendMessage('bot', 'Thinking...');
 
  try {
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        messages: [{ role: 'user', text: userMessage }],
      }),
    });
 
    if (!response.ok) {
      const errorData = await response.json().catch(() => null);
      const errorMessage = errorData?.error || 'Failed to get response from server.';
      throw new Error(errorMessage);
    }
 
    const data = await response.json();
 
    if (data.result) {
      thinkingMessage.textContent = data.result;
    } else {
      throw new Error('Sorry, no response received.');
    }
  } catch (error) {
    thinkingMessage.textContent = error.message || 'An unknown error occurred.';
  } finally {
    chatBox.scrollTop = chatBox.scrollHeight;
  }
});
 
function appendMessage(sender, text) {
  const msg = document.createElement('div');
  msg.classList.add('message', sender);
  msg.textContent = text;
  chatBox.appendChild(msg);
  chatBox.scrollTop = chatBox.scrollHeight;
  return msg;
}
