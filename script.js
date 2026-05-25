const t = document.getElementById("t");
if (t) {
  setInterval(
    () =>
      t.animate(
        [{ transform: "translateY(-10px)" }, { transform: "translateY(0)" }],
        150,
      ),
    900,
  );
}

const year = document.getElementById("year");
if (year) year.textContent = String(new Date().getFullYear());
