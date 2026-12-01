$(document).ready(function () {
  var $list = $("#ft_list");

  function saveCookie() {
    var items = [];
    $list.find(".todo").each(function () {
      items.push($(this).text());
    });
    var value = encodeURIComponent(JSON.stringify(items));
    document.cookie = "todos=" + value + "; max-age=31536000; path=/";
  }

  function addTodo(text, save) {
    var $div = $("<div></div>").addClass("todo").text(text);
    $div.click(function () {
      if (confirm("Do you want to remove this TO DO?")) {
        $div.remove();
        saveCookie();
      }
    });
    $list.prepend($div);
    if (save) saveCookie();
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

  $("#new").click(function () {
    var text = prompt("New TO DO:");
    if (text !== null && text.trim() !== "") {
      addTodo(text.trim(), true);
    }
  });

  loadCookie();
});
