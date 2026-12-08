(function () {
  try {
    if (localStorage.getItem("ciscsr-palette") === "swapped") {
      document.documentElement.setAttribute("data-palette", "swapped");
    }
  } catch (err) {
    /* storage can be unavailable */
  }
})();
