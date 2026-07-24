const tabButtons = document.querySelectorAll(".tab-btn");
const tabPanels = document.querySelectorAll(".tab-panel");

tabButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    const targetId = button.getAttribute("data-tab");

    // Deactivate all buttons and panels
    tabButtons.forEach(function (btn) {
      btn.classList.remove("active");
      btn.setAttribute("aria-selected", "false");
    });
    tabPanels.forEach(function (panel) {
      panel.classList.remove("active");
    });

    // Activate the clicked tab and its matching panel
    button.classList.add("active");
    button.setAttribute("aria-selected", "true");
    document.getElementById(targetId).classList.add("active");
  });
});
