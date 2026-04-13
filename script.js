let display = document.getElementById("display");
let historyDiv = document.getElementById("history");
let history = [];
let memory = null;

function appendValue(value) {
  display.value += value;
}

function clearDisplay() {
  display.value = "";
}

function calculate() {
  try {
    let expression = display.value.replace('%', '/100'); // handle percentage
    let result = eval(expression);
    display.value = result;
    addToHistory(expression, result);
  } catch (error) {
    display.value = "Error";
  }
}

function sqrt() {
  try {
    let value = parseFloat(display.value);
    if (!isNaN(value)) {
      let result = Math.sqrt(value);
      display.value = result;
      addToHistory(`√${value}`, result);
    }
  } catch {
    display.value = "Error";
  }
}

function memoryStore() {
  if (display.value !== "") {
    memory = display.value;
    addToHistory("Stored in Memory", memory);
  }
}

function memoryRecall() {
  if (memory !== null) {
    display.value += memory;
    addToHistory("Recalled from Memory", memory);
  }
}

function addToHistory(expression, result) {
  let entry = `${expression} = ${result}`;
  history.push(entry);
  renderHistory();
}

function renderHistory() {
  historyDiv.innerHTML = "";
  history.forEach(item => {
    let div = document.createElement("div");
    div.className = "history-item";
    div.textContent = item;
    historyDiv.appendChild(div);
  });
}
