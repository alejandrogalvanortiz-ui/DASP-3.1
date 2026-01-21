let conversationMessages = []; // Guardamos la conversación completa

function sendMessage() {
    const input = document.getElementById("user-input");
    const message = input.value.trim();
    if (message === "") return;

    addMessage(message, "user-message");
    input.value = "";


const data = JSON.stringify({
	messages: [
		{
			role: 'user',
			content: message
		}
	],
	web_access: false
});


    // Creamos el XMLHttpRequest
    const xhr = new XMLHttpRequest();
    xhr.withCredentials = true;

    // xhr.onreadystatechange = function () {
    //     if (xhr.readyState === XMLHttpRequest.DONE) {
    //         try {
    //             const dataResponse = JSON.parse(xhr.responseText);
    //             console.log(dataResponse); // Para depuración

    //             // Extraemos la respuesta del bot
    //             let botReply = "No he recibido respuesta del servidor.";

    //             // La respuesta puede estar en dataResponse.response.content
    //             if (dataResponse.response && dataResponse.response.content) {
    //                 botReply = dataResponse.response.content;
    //             } 
    //             // O en el último mensaje de dataResponse.messages
    //             else if (dataResponse.messages && dataResponse.messages.length > 0) {
    //                 const lastMsg = dataResponse.messages[dataResponse.messages.length - 1];
    //                 if (lastMsg.role === "assistant") {
    //                     botReply = lastMsg.content;
    //                 }
    //             }

    //             addMessage(botReply, "bot-message");
    //             conversationMessages.push({ role: "assistant", content: botReply });

    //         } catch (err) {
    //             console.error(err);
    //             addMessage("Error al procesar la respuesta del servidor.", "bot-message");
    //         }
    //     }
    // };
    xhr.addEventListener('readystatechange', function () {
	if (this.readyState === this.DONE) {
		console.log(this.responseText);
        addMessage(JSON.parse(this.responseText).result, "bot-message");
	}
});

    xhr.open("POST", "https://open-ai21.p.rapidapi.com/conversationllama");
    xhr.setRequestHeader("x-rapidapi-key", "f778873164mshbd14da0bfba06d8p1eab3djsn888e67403762");
    xhr.setRequestHeader("x-rapidapi-host", "open-ai21.p.rapidapi.com");
    xhr.setRequestHeader("Content-Type", "application/json");

    xhr.send(data);
}

function addMessage(text, className) {
    const chat = document.getElementById("chat-container");
    const messageDiv = document.createElement("div");
    messageDiv.className = className;
    messageDiv.textContent = text;
    chat.appendChild(messageDiv);
    chat.scrollTop = chat.scrollHeight;
}




// f778873164mshbd14da0bfba06d8p1eab3djsn888e67403762