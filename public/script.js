document.getElementById('sendButton').addEventListener('click', async () => {
    const messageInput = document.getElementById('messageInput');
    const message = messageInput.value;
    const responseArea = document.getElementById('responseArea');
    const jsonResponse = document.getElementById('jsonResponse');

    if (!message.trim()) {
        alert('Por favor, digite uma mensagem.');
        return;
    }

    try {
        const res = await fetch('/api/message', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ message: message })
        });

        const data = await res.json();

        // Display the JSON object prettified
        jsonResponse.textContent = JSON.stringify(data, null, 2);
        responseArea.classList.remove('hidden');
    } catch (error) {
        console.error('Erro:', error);
        alert('Erro ao comunicar com o servidor.');
    }
});
