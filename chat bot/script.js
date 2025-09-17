document.getElementById('send-button').addEventListener('click', sendMessage);
document.getElementById('user-input').addEventListener('keypress', function(e) {
  if (e.key === 'Enter') {
    sendMessage();
  }
});

function sendMessage() {
  const userInput = document.getElementById('user-input').value;
  if (userInput.trim() === '') return;

  appendMessage(userInput, 'user');
  document.getElementById('user-input').value = '';

  // Simple bot response
  setTimeout(() => {
    const botResponse = getBotResponse(userInput);
    appendMessage(botResponse, 'bot');
  }, 1000);
}

function appendMessage(message, sender) {
  const messageElement = document.createElement('div');
  messageElement.classList.add('message', sender);
  messageElement.textContent = message;
  document.getElementById('chat-body').appendChild(messageElement);
  document.getElementById('chat-body').scrollTop = document.getElementById('chat-body').scrollHeight;
}

function getBotResponse(input) {
  
  const responses = {
    'hello': 'Hi there! How can I help you?',
    'how are you': 'I\'m a bot, but I\'m functioning as expected!',
    'bye': 'Goodbye! Have a great day!'
  };

  const normalizedInput = input.toLowerCase();
  return responses[normalizedInput] || 'I\'m not sure how to respond to that.';
}