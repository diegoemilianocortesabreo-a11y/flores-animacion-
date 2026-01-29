const canvas = document.getElementById("flores");
const ctx = canvas.getContext("2d");

function ajustarCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}

ajustarCanvas();
window.addEventListener("resize", ajustarCanvas);

let flores = [];

function crearFlor() {
  flores.push({
    x: Math.random() * canvas.width,
    y: canvas.height + 10,
    r: Math.random() * 8 + 4,
    v: Math.random() * 1.5 + 0.5
  });
}

function dibujarFlor(f) {
  ctx.beginPath();
  ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
  ctx.fillStyle = "pink";
  ctx.fill();
}

function animar() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  for (let i = 0; i < flores.length; i++) {
    flores[i].y -= flores[i].v;
    dibujarFlor(flores[i]);
  }

  requestAnimationFrame(animar);
}

setInterval(crearFlor, 200);
animar();
