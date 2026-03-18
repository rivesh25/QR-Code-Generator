const input = document.getElementById('qr-text');
const button = document.getElementById('generate-btn');
const qrContainer = document.getElementById('qr-container');

button.addEventListener('click', () => {
    const text = input.value;
    if (text) {
        const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${encodeURIComponent(text)}`;
        qrContainer.innerHTML = `<img src="${qrUrl}" alt="QR Code" />`;
    } else {
        alert("Please enter some text or URL.");
    }
});
