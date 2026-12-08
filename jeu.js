const canvas = document.getElementById("jeu");
const ctx = canvas.getContext("2d");

const joueur = { x: 170, y: 460, w: 60, h: 20, vitesse: 6 };
let etoiles = [];
let score = 0;
const touches = {};

document.addEventListener("keydown", e => touches[e.key] = true);
document.addEventListener("keyup", e => touches[e.key] = false);

function boucle() {
  // Déplacement du joueur
  if (touches["ArrowLeft"]) joueur.x -= joueur.vitesse;
  if (touches["ArrowRight"]) joueur.x += joueur.vitesse;
  joueur.x = Math.max(0, Math.min(canvas.width - joueur.w, joueur.x));

  // Nouvelle étoile de temps en temps
  if (Math.random() < 0.03) etoiles.push({ x: Math.random() * 380 + 10, y: 0 });

  // Mise à jour des étoiles
  etoiles.forEach(e => e.y += 3);
  etoiles = etoiles.filter(e => {
    const attrapee = e.y >= joueur.y && e.y <= joueur.y + joueur.h
                  && e.x >= joueur.x && e.x <= joueur.x + joueur.w;
    if (attrapee) {
      score++;
      document.getElementById("score").textContent = score;
      return false;
    }
    return e.y < canvas.height;
  });

  // Dessin
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = "#4ade80";
  ctx.fillRect(joueur.x, joueur.y, joueur.w, joueur.h);
  ctx.font = "20px serif";
  etoiles.forEach(e => ctx.fillText("⭐", e.x - 10, e.y));

  requestAnimationFrame(boucle);
}
boucle();
