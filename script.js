const pacman = document.getElementById("pacman");
 const enemy = document.getElementById("enemy");
 const scoreEl = document.getElementById("score");
 const livesEl = document.getElementById("lives");
 const foodsContainer = document.getElementById("foods");
 let score, lives, pacmanX, pacmanY, enemyX, enemyY;
 const step = 20;
 const enemyStep = 5; // más lento que Pac-Man
 const totalFoods = 10; // número de pelotas
 // Inicializar juego
 function initGame() {
 score = 0;
 lives = 5;
 pacmanX = 200;
 pacmanY = 200;
 enemyX = 50;
 enemyY = 50;
 pacman.style.left = pacmanX + "px";
 pacman.style.top = pacmanY + "px";
 enemy.style.left = enemyX + "px";
 enemy.style.top = enemyY + "px";
 scoreEl.textContent = "Puntaje: " + score;
 livesEl.textContent = "Vidas: " + lives;
 generateFoods();
 }
 initGame();
 // Generar varias pelotas
 function generateFoods() {
 foodsContainer.innerHTML = "";
 for (let i = 0; i < totalFoods; i++) {
 const food = document.createElement("div");
 food.classList.add("food");
 food.style.left = Math.floor(Math.random() * 370) + "px";
 food.style.top = Math.floor(Math.random() * 370) + "px";
 foodsContainer.appendChild(food);
 }
 }
 // Movimiento Pac-Man
 document.addEventListener("keydown", (e) => {
 if (lives <= 0) return;
 if (e.key === "ArrowUp") pacmanY-= step;
 if (e.key === "ArrowDown") pacmanY += step;
 if (e.key === "ArrowLeft") pacmanX-= step;
 if (e.key === "ArrowRight") pacmanX += step;
 // límites del tablero
 if (pacmanX < 0) pacmanX = 0;
 if (pacmanX > 370) pacmanX = 370;
 if (pacmanY < 20) pacmanY = 20;
 if (pacmanY > 370) pacmanY = 370;
 pacman.style.left = pacmanX + "px";
 pacman.style.top = pacmanY + "px";
 checkFoodCollision();
 checkEnemyCollision();
 });
 // Movimiento enemigo más lento
 function moveEnemy() {
 if (lives <= 0) return;
 if (enemyX < pacmanX) enemyX += enemyStep;
 if (enemyX > pacmanX) enemyX-= enemyStep;
 if (enemyY < pacmanY) enemyY += enemyStep;
 if (enemyY > pacmanY) enemyY-= enemyStep;
 enemy.style.left = enemyX + "px";
 enemy.style.top = enemyY + "px";
 checkEnemyCollision();
 }
 setInterval(moveEnemy, 100);
 // Colisión con comida
 function checkFoodCollision() {
 const foods = document.querySelectorAll(".food");
 foods.forEach((food) => {
 if (isColliding(pacman, food)) {
 score += 10;
 scoreEl.textContent = "Puntaje: " + score;
 food.remove();
 if (document.querySelectorAll(".food").length === 0) {
 alert("¡Ganaste! Puntaje final: " + score);
 initGame();
 }
 }
 });
 }
 // Colisión con enemigo
 function checkEnemyCollision() {
 if (isColliding(pacman, enemy)) {
 loseLife();
 }
 }
 // Restar vida
 function loseLife() {
 lives--;
 livesEl.textContent = "Vidas: " + lives;
 pacmanX = 200;
 pacmanY = 200;
 pacman.style.left = pacmanX + "px";
 pacman.style.top = pacmanY + "px";
 if (lives <= 0) {
 alert("¡Game Over! Puntaje final: " + score);
 initGame();
 }
 }
 // Detección de colisiones
 function isColliding(a, b) {
 const rectA = a.getBoundingClientRect();
 const rectB = b.getBoundingClientRect();
 return !(
 rectA.right < rectB.left ||
 rectA.left > rectB.right ||
 rectA.bottom < rectB.top ||
 rectA.top > rectB.bottom
 );
 }