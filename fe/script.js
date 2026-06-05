const API_URL = "https://genzbot-c1hi.onrender.com/chat";

const chatBox =
    document.getElementById("chat-box");

const input =
    document.getElementById("message");

const modeSelect =
    document.getElementById("mode");

const sendBtn =
    document.getElementById("send-btn");

const counter =
    document.getElementById("counter");


// ======================
// TIME
// ======================

function getTime() {

    return new Date().toLocaleTimeString(
        [],
        {
            hour: "2-digit",
            minute: "2-digit"
        }
    );
}


// ======================
// ESCAPE USER HTML
// ======================

function escapeHtml(text) {

    const div =
        document.createElement("div");

    div.textContent = text;

    return div.innerHTML;
}


// ======================
// SCROLL
// ======================

function scrollToBottom() {

    chatBox.scrollTop =
        chatBox.scrollHeight;
}


// ======================
// ADD MESSAGE
// ======================

function addMessage(content, sender) {

    const messageDiv =
        document.createElement("div");

    messageDiv.classList.add(
        "message",
        sender
    );

    const senderName =
        sender === "bot"
            ? "🤖 GenZBot"
            : "👤 You";

    const messageContent =
        sender === "bot"
            ? marked.parse(content)
            : escapeHtml(content);

    messageDiv.innerHTML = `
        <div class="message-header">

            <span>
                ${senderName}
            </span>

            <span class="timestamp">
                ${getTime()}
            </span>

        </div>

        <div class="message-content">
            ${messageContent}
        </div>
    `;

    chatBox.appendChild(
        messageDiv
    );

    scrollToBottom();
}


// ======================
// LOADING
// ======================

function showLoading() {

    const loadingDiv =
        document.createElement("div");

    loadingDiv.id = "loading";

    loadingDiv.classList.add(
        "message",
        "bot"
    );

    loadingDiv.innerHTML = `
        <div class="message-header">

            🤖 GenZBot

        </div>

        <div class="typing">

            <span></span>
            <span></span>
            <span></span>

        </div>
    `;

    chatBox.appendChild(
        loadingDiv
    );

    scrollToBottom();
}


function removeLoading() {

    const loading =
        document.getElementById(
            "loading"
        );

    if (loading) {

        loading.remove();
    }
}


// ======================
// SEND MESSAGE
// ======================

async function sendMessage() {

    const welcome =
        document.querySelector(
            ".welcome"
        );

    if (welcome) {

        welcome.remove();
    }

    const message =
        input.value.trim();

    if (!message) return;

    addMessage(
        message,
        "user"
    );

    input.value = "";

    counter.textContent =
        "0 / 500";

    sendBtn.disabled = true;

    showLoading();

    try {

        const response =
            await fetch(
                API_URL,
                {
                    method: "POST",

                    headers: {
                        "Content-Type":
                            "application/json"
                    },

                    body: JSON.stringify({
                        message,
                        mode: modeSelect.value
                    })
                }
            );

        const data =
            await response.json();

        removeLoading();

        addMessage(
            data.reply,
            "bot"
        );

    } catch (error) {

        removeLoading();

        addMessage(
            "⚠️ Failed to connect to backend.",
            "bot"
        );

        console.error(error);
    }

    sendBtn.disabled = false;

    input.focus();

    scrollToBottom();
}


// ======================
// ENTER KEY
// ======================

input.addEventListener(
    "keypress",
    function (event) {

        if (
            event.key === "Enter"
        ) {

            event.preventDefault();

            sendMessage();
        }
    }
);


// ======================
// CHARACTER COUNTER
// ======================

input.addEventListener(
    "input",
    () => {

        counter.textContent =
            `${input.value.length} / 500`;
    }
);


// ======================
// MODE DISPLAY
// ======================

modeSelect.addEventListener(
    "change",
    () => {

        document.getElementById(
            "current-mode"
        ).textContent =
            modeSelect.options[
                modeSelect.selectedIndex
            ].text;
    }
);


// ======================
// CLEAR CHAT
// ======================

document
    .getElementById(
        "clear-chat"
    )
    .addEventListener(
        "click",
        () => {

            chatBox.innerHTML = "";

            createWelcomeCard();
        }
    );


// ======================
// WELCOME CARD
// ======================

function createWelcomeCard() {

    const welcome =
        document.createElement("div");

    welcome.classList.add(
        "welcome"
    );

    welcome.innerHTML = `

        <h2>
            💀 Welcome to GenZBot
        </h2>

        <p>
            Choose a personality and start chatting.
        </p>

        <div class="mode-grid">

            <div class="mode-card">
                😎 <strong>GenZ</strong>
                <br>
                Casual & Funny
            </div>

            <div class="mode-card">
                🔥 <strong>Roast</strong>
                <br>
                Playful Destruction
            </div>

            <div class="mode-card">
                😏 <strong>Rizz</strong>
                <br>
                Maximum Charisma
            </div>

            <div class="mode-card">
                💀 <strong>Unhinged</strong>
                <br>
                Pure Chaos
            </div>

            <div class="mode-card">
                🚀 <strong>Motivate</strong>
                <br>
                Lock In Mode
            </div>

        </div>
    `;

    chatBox.appendChild(
        welcome
    );
}


// ======================
// APP START
// ======================

window.addEventListener(
    "load",
    () => {

        createWelcomeCard();

        input.focus();
    }
);