const chatIcon = document.getElementById('chatIcon');
const chatBoxWrapper = document.getElementById('chatBoxWrapper');
const closeChat = document.getElementById('closeChat');
const sendBtn = document.getElementById('sendBtn');
const messageInput = document.querySelector('textarea');

chatIcon.addEventListener('click', () => {
    chatBoxWrapper.style.display = 'block';
    chatBoxWrapper.classList.remove('hide');
    chatBoxWrapper.classList.add('show');
});

closeChat.addEventListener('click', () => {
    chatBoxWrapper.classList.remove('show');
    chatBoxWrapper.classList.add('hide');

    // Delay hiding element to allow animation to finish
    setTimeout(() => {
        chatBoxWrapper.style.display = 'none';
    }, 300); // Match animation-duration in CSS
});

// Toast notification function
function showToast(message, type = 'success') {
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.innerHTML = `
        <i class="fas fa-check-circle"></i>
        <span>${message}</span>
    `;
    
    document.body.appendChild(toast);
    
    // Trigger animation
    setTimeout(() => {
        toast.classList.add('show');
    }, 10);
    
    // Remove toast after 3 seconds
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => {
            document.body.removeChild(toast);
        }, 300);
    }, 3000);
}

sendBtn.addEventListener('click', () => {
    showToast('Message Sent! Your message has been delivered.');
    messageInput.value = '';
});