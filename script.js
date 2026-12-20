(function () {
  var type = "portrait";
  var lumiere = "naturelle";
  var sortie = document.getElementById("brief-resultat");
  function maj() {
    sortie.textContent = "Brief prêt : " + type + ", lumière " + lumiere + ". Appelez pour fixer la séance.";
  }
  document.querySelectorAll("[data-type]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      document.querySelectorAll("[data-type]").forEach(function (b) { b.classList.remove("actif"); });
      btn.classList.add("actif");
      type = btn.getAttribute("data-type");
      maj();
    });
  });
  document.querySelectorAll("[data-lumiere]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      document.querySelectorAll("[data-lumiere]").forEach(function (b) { b.classList.remove("actif"); });
      btn.classList.add("actif");
      lumiere = btn.getAttribute("data-lumiere");
      maj();
    });
  });
  maj();
})();
