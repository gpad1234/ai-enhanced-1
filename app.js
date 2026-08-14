const form = document.querySelector("#prompt-form");
const prompt = document.querySelector("#prompt");
const messages = document.querySelector("#messages");
const actionLabel = document.querySelector("#active-action");
const actionButtons = document.querySelectorAll(".action-button");
const characterCount = document.querySelector("#character-count");
const sendButton = document.querySelector("#send-button");

let activeAction = "Summarize";

actionButtons.forEach((button) => {
  button.addEventListener("click", () => {
    activeAction = button.dataset.action;
    actionLabel.textContent = activeAction;
    actionButtons.forEach((actionButton) => {
      actionButton.classList.toggle("is-active", actionButton === button);
    });
    prompt.focus();
  });
});

prompt.addEventListener("input", () => {
  characterCount.textContent = `${prompt.value.length} / ${prompt.maxLength}`;
});

prompt.addEventListener("keydown", (event) => {
  if (event.key === "Enter" && (event.metaKey || event.ctrlKey)) {
    form.requestSubmit();
  }
});

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  const request = prompt.value.trim();

  if (!request) return;

  appendMessage("You", request, "user-message");
  prompt.value = "";
  characterCount.textContent = `0 / ${prompt.maxLength}`;
  sendButton.disabled = true;
  sendButton.textContent = "Thinking...";

  await new Promise((resolve) => window.setTimeout(resolve, 450));
  appendMessage("Studio assistant", createLocalReply(activeAction, request), "assistant-message");

  sendButton.disabled = false;
  sendButton.textContent = "Ask assistant";
  prompt.focus();
});

function appendMessage(author, content, className) {
  const message = document.createElement("article");
  const authorLabel = document.createElement("p");
  const text = document.createElement("p");

  message.className = `message ${className}`;
  authorLabel.className = "message-author";
  authorLabel.textContent = author;
  text.textContent = content;
  message.append(authorLabel, text);
  messages.append(message);
  message.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

function createLocalReply(action, request) {
  const templates = {
    Summarize: "I would condense this into the shortest useful version, keeping the main outcome and the next action.",
    Explain: "I would break this into a few ordered steps, define unfamiliar terms, and check each step before moving on.",
    Brainstorm: "I would generate several distinct directions first, then keep the options that fit the goal and constraints.",
    Rewrite: "I would preserve the meaning, choose a clearer structure, and match the voice to the intended reader."
  };

  return `${templates[action]}\n\nFor this local demo, I received: "${request}"\n\nLesson 2 replaces this deterministic reply with a protected server request.`;
}