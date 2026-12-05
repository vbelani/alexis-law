var menu = document.getElementById("menu");
menu.addEventListener("click", function (e) {
  if (e.target.closest("a")) menu.open = false;
});
document.addEventListener("keydown", function (e) {
  if (e.key === "Escape" && menu.open) {
    menu.open = false;
    menu.querySelector("summary").focus();
  }
});

document.getElementById("year").textContent = new Date().getFullYear();

function openEmailApp(url) {
  window.location.href = url;
}
var form = document.getElementById("contact-form");
if (form) {
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var name = document.getElementById("name").value.trim();
    var subject = document.getElementById("subject").value.trim() || "Consult request from " + name;
    var body = "Name: " + name + "\r\n\r\n" + document.getElementById("message").value.trim().replace(/\r?\n/g, "\r\n");
    openEmailApp(form.getAttribute("action") + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body));
    var status = document.getElementById("form-status");
    status.hidden = false;
    status.focus();
  });
}
