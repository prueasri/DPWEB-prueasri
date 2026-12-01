var list = document.getElementById("ft_list");

function saveCookie() {
  var items = [];
  var nodes = list.getElementsByClassName("todo");
  for (var i = 0; i < nodes.length; i++) {
    items.push(nodes[i].textContent);
  }
  var value = encodeURIComponent(JSON.stringify(items));
  document.cookie = "todos=" + value + "; max-age=31536000; path=/";
}

function loadCookie() {
  var cookies = document.cookie.split("; ");
  for (var i = 0; i < cookies.length; i++) {
    if (cookies[i].indexOf("todos=") === 0) {
      try {
        var items = JSON.parse(decodeURIComponent(cookies[i].substring(6)));
        for (var j = items.length - 1; j >= 0; j--) {
          addTodo(items[j], false);
        }
      } catch (e) {}
    }
  }
}

function addTodo(text, save) {
  var div = document.createElement("div");
  div.className = "todo";
  div.textContent = text;
  div.addEventListener("click", function () {
    if (confirm("Do you want to remove this TO DO?")) {
      list.removeChild(div);
      saveCookie();
    }
  });
  list.insertBefore(div, list.firstChild);
  if (save) saveCookie();
}

document.getElementById("new").addEventListener("click", function () {
  var text = prompt("New TO DO:");
  if (text !== null && text.trim() !== "") {
    addTodo(text.trim(), true);
  }
});

loadCookie();
