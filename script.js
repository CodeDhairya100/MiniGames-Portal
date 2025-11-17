// ------------------- Games -------------------
const games = [
  {
    name: "Rock Paper Scissor",
    desc: "Single player game where you play rock-paper-scissor with the computer.",
    link: "RockPaperScissors-Game/rock-paper.html"
  },
  {
    name: "Tic-Tac-Toe",
    desc: "Duo-player tic-tac-toe game you can enjoy with your friends.",
    link: "Tic-Tac-Toe-Game/tic-tac-toe.html"
  }
];

const grid = document.getElementById("gameGrid");

games.forEach(game => {
  const card = document.createElement("div");
  card.className = "card";

  card.innerHTML = `
    <h3>${game.name}</h3>
    <p>${game.desc}</p>
    <a href="${game.link}" target="_blank">Play</a>
  `;

  grid.appendChild(card);
});


// ------------------- Theme Toggle -------------------
const toggleBtn = document.getElementById("themeToggle");
const body = document.body;

// Load previously saved theme
const savedTheme = localStorage.getItem("theme");

if (savedTheme) {
  body.classList.add(savedTheme);
  toggleBtn.textContent = savedTheme === "dark" ? "☀️ Light Mode" : "🌙 Dark Mode";
} else {
  body.classList.add("light"); // default
  toggleBtn.textContent = "🌙 Dark Mode";
}

toggleBtn.addEventListener("click", () => {
  if (body.classList.contains("light")) {
    body.classList.replace("light", "dark");
    toggleBtn.textContent = "☀️ Light Mode";
    localStorage.setItem("theme", "dark");
  } else {
    body.classList.replace("dark", "light");
    toggleBtn.textContent = "🌙 Dark Mode";
    localStorage.setItem("theme", "light");
  }
});
