const display = document.getElementById("display");
const historyList = document.getElementById("historyList");
const themeBtn = document.getElementById("themeBtn");

let history = [];
let isDark = true;

// Append value
function append(value) {
  display.value += value;
}

// Clear display
function clearDisplay() {
  display.value = "";
}

// Delete last character
function deleteLast() {
  display.value = display.value.slice(0, -1);
}

// Calculate result
function calculate() {
  try {
    const expression = display.value;
    const result = eval(expression);

    const record = `${expression} = ${result}`;
    history.push(record);

    updateHistory();
    display.value = result;
  } catch {
    display.value = "Error";
  }
}

// Update history UI
function updateHistory() {
  historyList.innerHTML = "";

  history.forEach((item) => {
    const li = document.createElement("li");
    li.textContent = item;
    historyList.appendChild(li);
  });
}

// Clear history
function clearHistory() {
  history = [];
  updateHistory();
}

// Toggle theme
function toggleTheme() {
  document.body.classList.toggle("light-mode");

  isDark = !isDark;
  themeBtn.textContent = isDark ? "🌙" : "☀️";
}

// Keyboard support
document.addEventListener("keydown", (event) => {
  const key = event.key;

  if (!isNaN(key) || "+-*/.".includes(key)) {
    append(key);
  } else if (key === "Enter") {
    calculate();
  } else if (key === "Backspace") {
    deleteLast();
  } else if (key === "Escape") {
    clearDisplay();
  }
});
