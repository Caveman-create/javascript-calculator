// History array
let history = [];

// Arithmetic functions
function add(a, b) {
  let result = a + b;
  saveHistory("add", a, b, result);
  return result;
}

function subtract(a, b) {
  let result = a - b;
  saveHistory("subtract", a, b, result);
  return result;
}

function multiply(a, b) {
  let result = a * b;
  saveHistory("multiply", a, b, result);
  return result;
}

function divide(a, b) {
  if (b === 0) {
    alert("Cannot divide by zero");
    return null;
  }
  let result = a / b;
  saveHistory("divide", a, b, result);
  return result;
}

// Save history
function saveHistory(operation, a, b, result) {
  let calculation = {
    operation: operation,
    operands: [a, b],
    result: result
  };

  history.push(calculation);
}

// Calculator handler
function calculate(type) {
  let a = parseFloat(document.getElementById("num1").value);
  let b = parseFloat(document.getElementById("num2").value);
  let result;

  if (isNaN(a) || isNaN(b)) {
    alert("Enter valid numbers");
    return;
  }

  if (type === "add") result = add(a, b);
  if (type === "subtract") result = subtract(a, b);
  if (type === "multiply") result = multiply(a, b);
  if (type === "divide") result = divide(a, b);

  document.getElementById("result").innerText = "Result: " + result;
}

// Show history
function showHistory() {
  let list = document.getElementById("history");
  list.innerHTML = "";

  if (history.length === 0) {
    list.innerHTML = "<li>No calculations yet</li>";
    return;
  }

  history.forEach(item => {
    let li = document.createElement("li");
    li.textContent = `${item.operation}: ${item.operands[0]} and ${item.operands[1]} = ${item.result}`;
    list.appendChild(li);
  });
}