document.getElementById("calc").addEventListener("submit", function (e) {
  e.preventDefault();

  var a = document.getElementById("left").value.trim();
  var b = document.getElementById("right").value.trim();
  var op = document.getElementById("op").value;

  if (!/^\d+$/.test(a) || !/^\d+$/.test(b)) {
    alert("Error :(");
    return;
  }

  a = parseInt(a, 10);
  b = parseInt(b, 10);

  if ((op === "/" || op === "%") && b === 0) {
    alert("It's over 9000!");
    return;
  }

  var result;
  if (op === "+") result = a + b;
  else if (op === "-") result = a - b;
  else if (op === "*") result = a * b;
  else if (op === "/") result = a / b;
  else result = a % b;

  console.log(result);
  alert(result);
});

setInterval(function () {
  alert("Please, use me...");
}, 30000);
