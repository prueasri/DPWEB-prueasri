$(document).ready(function () {
  $("#calc").submit(function (e) {
    e.preventDefault();

    var a = $("#left").val().trim();
    var b = $("#right").val().trim();
    var op = $("#op").val();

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
});
