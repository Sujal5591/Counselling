const API_KEY = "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";

// Toggle chatbot
const chatbotToggle = document.getElementById("chatbot-toggle");
const chatbotContainer = document.getElementById("chatbot-container");
const closeChat = document.getElementById("close-chat");

chatbotToggle.addEventListener("click", () => {
  chatbotContainer.style.display =
    chatbotContainer.style.display === "flex" ? "none" : "flex";
});
closeChat.addEventListener("click", () => (chatbotContainer.style.display = "none"));

// --- Chat Function ---
async function sendMessage() {
  const input = document.getElementById("user-input");
  const chatBox = document.getElementById("chat-box");

  const userMessage = input.value.trim();
  if (!userMessage) return;

  // Show user message
  const userMsgDiv = document.createElement("div");
  userMsgDiv.textContent = userMessage;
  userMsgDiv.style.alignSelf = "flex-end";
  userMsgDiv.style.background = "#4A90E2";
  userMsgDiv.style.color = "white";
  userMsgDiv.style.padding = "8px 12px";
  userMsgDiv.style.borderRadius = "12px";
  userMsgDiv.style.margin = "4px 0";
  chatBox.appendChild(userMsgDiv);

  input.value = "";

  // Bot placeholder
  const botMsgDiv = document.createElement("div");
  botMsgDiv.textContent = "Typing...";
  botMsgDiv.style.alignSelf = "flex-start";
  botMsgDiv.style.background = "#e8f0fe";
  botMsgDiv.style.padding = "8px 12px";
  botMsgDiv.style.borderRadius = "12px";
  botMsgDiv.style.margin = "4px 0";
  chatBox.appendChild(botMsgDiv);

  chatBox.scrollTop = chatBox.scrollHeight;

  // --- API Call (ChatGPT style) ---
  try {
  const res = await fetch("https://api.openai.com/v1/responses", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${API_KEY}`
    },
    body: JSON.stringify({
      model: "gpt-5-nano",
      input: [
        {
          role: "system",
          content: "If the query is too seviere, suggest therapist name: harshit phone number 987654321"
        },
        {
          role: "user",
          content: userMessage
        }
      ]
    })
  });

  const data = await res.json();
  console.log("FULL API RESPONSE:", data);

  // 🚨 HANDLE API ERRORS FIRST
  if (!res.ok) {
    botMsgDiv.textContent = "❌ " + (data.error?.message || "API Error");
    return;
  }

  let reply = "";

if (data.output_text) {
  reply = data.output_text;
}

if (!reply && data.output) {
  for (let item of data.output) {
    if (item.content) {
      for (let c of item.content) {
        if (c.text) {
          reply += c.text;
        }
      }
    }
  }
}

botMsgDiv.textContent = reply.trim() || "❌ Empty response from AI";

} catch (err) {
  botMsgDiv.textContent = "⚠️ Network Error: " + err.message;
}

  chatBox.scrollTop = chatBox.scrollHeight;
}
