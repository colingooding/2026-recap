const menuToggle = document.getElementById("menuToggle");
const siteNavigation = document.getElementById("siteNavigation");
const drawerClose = document.getElementById("drawerClose");
const drawerBackdrop = document.getElementById("drawerBackdrop");

function setNavigationOpen(isOpen) {
  siteNavigation.classList.toggle("is-open", isOpen);
  siteNavigation.setAttribute("aria-hidden", String(!isOpen));
  siteNavigation.inert = !isOpen;
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  drawerBackdrop.hidden = !isOpen;

  if (isOpen) {
    drawerClose.focus();
  } else {
    menuToggle.focus();
  }
}

menuToggle.addEventListener("click", function () {
  setNavigationOpen(menuToggle.getAttribute("aria-expanded") !== "true");
});

drawerClose.addEventListener("click", function () {
  setNavigationOpen(false);
});

drawerBackdrop.addEventListener("click", function () {
  setNavigationOpen(false);
});

siteNavigation.addEventListener("click", function (event) {
  if (event.target.closest("a")) {
    setNavigationOpen(false);
  }
});

document.addEventListener("keydown", function (event) {
  if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
    setNavigationOpen(false);
  }
});