document.addEventListener('DOMContentLoaded', () => {
    const chatBtn = document.getElementById('chatbot-button');
    const chatWindow = document.getElementById('chatbot-window');
    const closeChat = document.getElementById('close-chatbot');
    const sendBtn = document.getElementById('send-chat');
    const chatInput = document.getElementById('chat-input');
    const chatMessages = document.getElementById('chatbot-messages');

    const responses = {
        "hello": "Hi there! How can I help you today?",
        "hi": "Hello! Interested in learning more about Soumya's work?",
        "skills": "Soumya is proficient in C, Java, Python, and DSA. He also has experience with Flask and Machine Learning.",
        "projects": "His top projects include an AI-powered Event Dashboard and a Fashion E-commerce site. Type 'projects' in the terminal for more!",
        "goal": "Soumya aims to build AI solutions that contribute to sustainability and solve real-world problems.",
        "career": "He's looking to join an ML-based startup or any innovative tech team where he can make an impact.",
        "contact": "You can reach Soumya via the contact form or through LinkedIn/GitHub.",
        "default": "That's an interesting question! I don't have a specific answer for that, but feel free to check out Soumya's 'About Me' section."
    };

    chatBtn.addEventListener('click', () => {
        chatWindow.classList.toggle('chatbot-hidden');
    });

    closeChat.addEventListener('click', () => {
        chatWindow.classList.add('chatbot-hidden');
    });

    sendBtn.addEventListener('click', sendMessage);
    chatInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') sendMessage();
    });

    function sendMessage() {
        const text = chatInput.value.toLowerCase().trim();
        if (text === '') return;

        addMessage(chatInput.value, 'user-msg');
        chatInput.value = '';

        setTimeout(() => {
            const reply = getResponse(text);
            addMessage(reply, 'bot-msg');
        }, 500);
    }

    function addMessage(text, type) {
        const msg = document.createElement('div');
        msg.className = type;
        msg.innerText = text;
        chatMessages.appendChild(msg);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    function getResponse(text) {
        for (let key in responses) {
            if (text.includes(key)) return responses[key];
        }
        return responses["default"];
    }
});
