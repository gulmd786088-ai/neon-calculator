const result = document.getElementById("result");
const buttons = document.querySelectorAll("button");

let expression = "";

buttons.forEach(button => {
  button.addEventListener("click", () => {
    const value = button.innerText;

    if (value === "AC") {
      expression = "";
      result.value = "";
    }
    else if (value === "DEL") {
      expression = expression.slice(0, -1);
      result.value = expression;
    }
    else if (value === "=") {
      try {
        expression = eval(expression).toString();
        result.value = expression;
      } catch {
        result.value = "Error";
        expression = "";
      }
    }
    else {
      expression += value;
      result.value = expression;
    }
  });
});
