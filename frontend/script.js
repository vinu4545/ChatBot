async function sendMessage() {

    const input = document.getElementById("message");
    const chatbox = document.getElementById("chatbox");

    const userText = input.value;

    chatbox.innerHTML += "<p><b>You:</b> " + userText + "</p>";

    const response = await fetch("http://localhost:8000/chat", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            message: userText
        })
    });

    const data = await response.json();

    chatbox.innerHTML += "<p><b>Bot:</b> " + data.response + "</p>";

    input.value = "";
}