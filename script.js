const menu = document.getElementById("menu");
menu.addEventListener("click", function (event) {
  const item = event.target.closest("li");
  if (!item) return;
  alert(item.dataset.msg);
});