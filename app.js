
const commandInput = document.getElementById("commandInput");
const sendButton = document.getElementById("sendCommand");
const message = document.getElementById("message");
const taskCount = document.getElementById("taskCount");

let tasks = [];

sendButton.addEventListener("click", () => {
  const command = commandInput.value.trim();

  if (!command) {
    message.textContent = "Please enter a command first.";
    return;
  }

  const task = {
    id: crypto.randomUUID(),
    command,
    status: "Queued",
    createdAt: new Date().toISOString()
  };

  tasks.push(task);

  taskCount.textContent = String(tasks.length).padStart(2, "0");

  message.textContent =
    "Command added to the local task queue. AI execution is not connected yet.";

  commandInput.value = "";

  console.log("AI Universe Task Queue:", tasks);
});

commandInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter" && !event.shiftKey) {
    event.preventDefault();
    sendButton.click();
  }
});
