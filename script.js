document.addEventListener('DOMContentLoaded', () => {
    // === 1. Obtención de Elementos y Variables Iniciales ===
    const startScreen = document.getElementById('start-screen');
    const yesBtn = document.getElementById('yes-btn');
    const noBtn = document.getElementById('no-btn');
    const canvas = document.getElementById('mazeCanvas');
    const ctx = canvas.getContext('2d');
    const winMessage = document.getElementById('win-message');
    const infoScreen = document.getElementById('info-screen');
    const startGameBtn = document.getElementById('start-game-btn');
    const gameScreen = document.getElementById('game-screen'); 

    let gameStarted = false;
    let gameWon = false;

    // CONTROL DE VISIBILIDAD
    infoScreen.classList.add('hidden');
    gameScreen.classList.add('hidden');
    winMessage.classList.add('hidden');
    startScreen.classList.remove('hidden');

    // === 2. Lógica del Botón NO (Se Mueve) ===
    noBtn.addEventListener('click', (e) => {
        e.preventDefault(); 
        moveNoButton();
    });

    noBtn.addEventListener('mouseenter', () => {
        moveNoButton();
    });

    function moveNoButton() {
        const screenWidth = window.innerWidth;
        const screenHeight = window.innerHeight;
        const btnWidth = noBtn.offsetWidth;
        const btnHeight = noBtn.offsetHeight;

        const randomX = Math.floor(Math.random() * (screenWidth - btnWidth));
        const randomY = Math.floor(Math.random() * (screenHeight - btnHeight));

        noBtn.style.position = 'absolute';
        noBtn.style.left = `${randomX}px`;
        noBtn.style.top = `${randomY}px`;
    }

    // === 3. Lógica de Activación (Botón SÍ) ===
    yesBtn.addEventListener('click', () => {
        startScreen.classList.add('hidden');
        infoScreen.classList.remove('hidden');
        
        for (let i = 0; i < 15; i++) {
            createHeart();
        }
    });

    // === 4. Código del Laberinto y el Juego ===
    const maze = [
        [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
        [1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1],
        [1, 1, 1, 0, 1, 0, 1, 0, 1, 0, 1, 1, 1, 0, 1],
        [1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1],
        [1, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 1, 1, 1],
        [1, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 1, 0, 1],
        [1, 0, 1, 0, 1, 1, 1, 1, 1, 0, 1, 0, 1, 0, 1],
        [1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 1, 0, 0, 0, 1],
        [1, 1, 1, 0, 1, 0, 1, 0, 1, 1, 1, 1, 1, 0, 1],
        [1, 0, 1, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 1],
        [1, 0, 1, 1, 1, 0, 1, 1, 1, 1, 1, 0, 1, 0, 1],
        [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 1],
        [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0],
        [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], // Salida
        [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1]
    ];

    const cellSize = 40;
    canvas.width = maze[0].length * cellSize; 
    canvas.height = maze.length * cellSize;   

    let player = { x: 1, y: 1 };
    let particles = [];
    
    // Carga de imágenes (ASEGÚRATE QUE LOS NOMBRES COINCIDAN)
    const playerImg = new Image();
    playerImg.src = "shoulderLevel.png"; 
    
    const exitImg = new Image();
    exitImg.src = "cat.gif"; 

    // Variable para saber si ambas imágenes se han cargado
    let imagesLoaded = false;
    let loadedCount = 0;
    const totalImages = 2; 

    // Función de chequeo de carga (Soluciona el problema de que el personaje no se mueve)
    function checkImagesLoaded() {
        loadedCount++;
        if (loadedCount === totalImages) {
            imagesLoaded = true;
            if (gameStarted) {
                gameLoop();
            }
        }
    }

    playerImg.onload = checkImagesLoaded;
    exitImg.onload = checkImagesLoaded;
    
    // Si la carga falla, forzamos la cuenta para que el juego pueda iniciar sin la imagen
    playerImg.onerror = () => { console.error("Error al cargar shoulderLevel.png"); checkImagesLoaded(); };
    exitImg.onerror = () => { console.error("Error al cargar cat.gif"); checkImagesLoaded(); };


    function createParticle(x, y) {
        particles.push({
            x: x * cellSize + cellSize / 2,
            y: y * cellSize + cellSize / 2,
            size: Math.random() * 6 + 6,
            opacity: 1,
            life: 60
        });
    }

    function createHeart() {
        const heart = document.createElement('div');
        heart.textContent = '❤️';
        heart.classList.add('heart-animation');
        heart.style.left = Math.random() * 100 + 'vw';
        heart.style.bottom = '-50px'; 
        heart.style.fontSize = Math.random() * 20 + 20 + 'px'; 
        heart.style.animationDuration = Math.random() * 2 + 5 + 's'; 
        
        document.body.appendChild(heart);
        
        setTimeout(() => {
            heart.remove();
        }, 7000); 
    }

    function drawParticles() {
        for (let i = particles.length - 1; i >= 0; i--) {
            let p = particles[i];

            ctx.save();
            ctx.globalAlpha = p.opacity;
            ctx.fillStyle = "pink";
            
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.arc(p.x - p.size / 2, p.y - p.size / 3, p.size / 3, 0, Math.PI, true);
            ctx.arc(p.x + p.size / 2, p.y - p.size / 3, p.size / 3, 0, Math.PI, true);
            ctx.lineTo(p.x, p.y + p.size / 2);
            ctx.closePath();
            ctx.fill();

            ctx.restore();

            p.y += 0.3;
            p.opacity -= 0.015;
            p.life--;

            if (p.life <= 0 || p.opacity <= 0) {
                particles.splice(i, 1);
            }
        }
    }

    // El camino del laberinto es BLANCO (#ffffff)
    function drawMaze() {
        for (let row = 0; row < maze.length; row++) {
            for (let col = 0; col < maze[row].length; col++) {
                if (maze[row][col] === 1) {
                    // Gradiente para las paredes (color azul/morado)
                    const gradient = ctx.createLinearGradient(0, 0, cellSize, cellSize);
                    gradient.addColorStop(0, "#ff8fab"); 
                    gradient.addColorStop(0.5, "#9d4edd"); 
                    gradient.addColorStop(1, "#4cc9f0"); 
                    ctx.fillStyle = gradient;
                    ctx.fillRect(col * cellSize, row * cellSize, cellSize, cellSize);
                } else {
                    // ¡ASEGURADO! El camino es BLANCO (#ffffff)
                    ctx.fillStyle = "#ffffff"; 
                    ctx.fillRect(col * cellSize, row * cellSize, cellSize, cellSize);
                }
            }
        }
        ctx.imageSmoothingEnabled = false;
        if (exitImg.complete) {
            ctx.drawImage(exitImg, 14 * cellSize, 13 * cellSize, cellSize, cellSize);
        }
    }

    function drawPlayer() {
        if (playerImg.complete) {
            ctx.imageSmoothingEnabled = false; 
            ctx.drawImage(
                playerImg,
                player.x * cellSize,
                player.y * cellSize,
                cellSize, 
                cellSize
            );
        }
    }

    function checkWin() {
        if (!gameWon && player.x === 14 && player.y === 13) {
            gameWon = true;
            gameScreen.classList.add('hidden'); 
            winMessage.classList.remove('hidden'); 
        }
    }

    function movePlayer(e) {
        if (gameWon) return;

        let newX = player.x;
        let newY = player.y;

        createParticle(player.x, player.y); 

        switch (e.key) {
            case 'ArrowUp': newY--; break;
            case 'ArrowDown': newY++; break;
            case 'ArrowLeft': newX--; break;
            case 'ArrowRight': newX++; break;
        }
        
        if (maze[newY] && maze[newY][newX] === 0) {
            player.x = newX;
            player.y = newY;
        }
        checkWin();
    }

    startGameBtn.addEventListener('click', () => {
        if (gameStarted) return;
        gameStarted = true;
        infoScreen.classList.add('hidden');
        gameScreen.classList.remove('hidden'); 
        
        document.addEventListener('keydown', movePlayer);
        if (imagesLoaded) {
            gameLoop();
        } 
    });


    // Controles Móviles y Gestos
    document.querySelectorAll("#controls button").forEach(btn => {
        btn.addEventListener("click", () => {
            let dir = btn.getAttribute("data-dir");
            let event = { key: "" };
            if (dir === "up") event.key = "ArrowUp";
            if (dir === "down") event.key = "ArrowDown";
            if (dir === "left") event.key = "ArrowLeft";
            if (dir === "right") event.key = "ArrowRight";
            movePlayer(event);
        });
    });
    
    let touchStartX = 0;
    let touchStartY = 0;

    canvas.addEventListener("touchstart", (e) => {
        touchStartX = e.touches[0].clientX;
        touchStartY = e.touches[0].clientY;
    });

    canvas.addEventListener("touchend", (e) => {
        let dx = e.changedTouches[0].clientX - touchStartX;
        let dy = e.changedTouches[0].clientY - touchStartY;

        if (Math.abs(dx) > Math.abs(dy)) {
            if (dx > 30) movePlayer({ key: "ArrowRight" });
            else if (dx < -30) movePlayer({ key: "ArrowLeft" });
        } else {
            if (dy > 30) movePlayer({ key: "ArrowDown" });
            else if (dy < -30) movePlayer({ key: "ArrowUp" });
        }
    });

    // Bucle Principal del Juego
    function gameLoop() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        drawMaze();
        drawPlayer();
        drawParticles();
        if (!gameWon) requestAnimationFrame(gameLoop);
    }

    // Diálogo de Victoria 
    const dialogues = [
        { text: "“Yay! You did it so easy huh 💕”", img: "shoulderLevel.png" },
        { text: "“Like what i said, here is your kiss 😘”", img: "shoulderLevel.png" },
        // Nombre de imagen corregido aquí
        { text: "“Mwuaaahhh! Iloveyousomuchhhhhhh, baby! 💖”", img: "Ositos.gif" } 
    ];

    let dialogueIndex = 0;
    const dialogueElement = document.getElementById("dialogue");
    const chatImg = document.getElementById("chat-img"); 
    const nextBtn = document.getElementById("next-btn");
    const restartBtn = document.getElementById("restart-btn");
    
    dialogueElement.textContent = dialogues[dialogueIndex].text;
    chatImg.src = dialogues[dialogueIndex].img;

    nextBtn.addEventListener("click", () => {
        dialogueIndex++;
        if (dialogueIndex < dialogues.length) {
            dialogueElement.textContent = dialogues[dialogueIndex].text;
            chatImg.src = dialogues[dialogueIndex].img;
        } else {
            nextBtn.classList.add("hidden"); 
            restartBtn.classList.remove("hidden"); 
        }
    });

    restartBtn.addEventListener("click", () => {
        window.location.reload(); 
    });
});