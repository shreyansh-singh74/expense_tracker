console.log("Dark mode toggle script loaded ✅");

const toggleBtn = document.getElementById("toggleDarkMode");
const icon = document.getElementById("modeIcon");


if (localStorage.getItem("mode") === "dark") {
  document.body.classList.add("dark-mode");
}


updateIcon();

toggleBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
  const mode = document.body.classList.contains("dark-mode") ? "dark" : "light";
  localStorage.setItem("mode", mode);

  updateIcon();
});

function updateIcon() {
  icon.textContent = document.body.classList.contains("dark-mode") ? "☀️" : "🌙";
}
