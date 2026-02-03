const viewBtn = document.getElementById("viewBtn");
const participants = document.getElementById("participants");

viewBtn.addEventListener("click", () => {
  const open = participants.style.display === "block";
  participants.style.display = open ? "none" : "block";
  viewBtn.textContent = open ? "View Participants" : "Hide Participants";
});

/* FIRE FLICKER EFFECT */
setInterval(() => {
  document.querySelectorAll(".card").forEach(card => {
    card.style.boxShadow =
      `0 0 ${15 + Math.random()*25}px rgba(255,80,0,.4)`;
  });
}, 1200);
