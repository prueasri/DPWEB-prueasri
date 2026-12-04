$(document).ready(function () {
  var $balloon = $("#balloon");
  var colors = ["red", "green", "blue"];
  var colorIndex = 0;
  var size = 200;

  function render() {
    $balloon.css({
      width: size + "px",
      height: size + "px",
      "background-color": colors[colorIndex]
    });
  }

  $balloon.click(function () {
    size += 10;
    colorIndex = (colorIndex + 1) % colors.length;
    if (size > 420) {
      size = 200;
      colorIndex = 0;
    }
    render();
  });

  $balloon.mouseleave(function () {
    if (size > 200) {
      size -= 5;
    }
    colorIndex = (colorIndex + colors.length - 1) % colors.length;
    render();
  });
});
