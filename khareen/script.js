// ====== ELEMENTS ======
const loader = document.getElementById("loader");
const main = document.getElementById("mainContent");
const bgMusic = document.getElementById("bgMusic");
const loaderHearts = document.getElementById("loaderHearts");
const progressText = document.getElementById("progressText");
const loveButton = document.getElementById("loveButton");
const gallery = document.querySelector(".gallery");
const proposal = document.getElementById("proposal");
const danceGifContainer = document.getElementById("danceGifContainer");
const photoImgs = document.querySelectorAll(".gallery .photo img");

const sparkleCanvas = document.getElementById("sparkleCanvas");
const sparkleCtx = sparkleCanvas.getContext("2d");
const mouseCanvas = document.getElementById("mouseTrailCanvas");
const mouseCtx = mouseCanvas.getContext("2d");
const confettiCanvas = document.getElementById("confettiCanvas");
const confettiCtx = confettiCanvas.getContext("2d");

const danceGifs = document.querySelectorAll(".danceGif");

let sparkleParticles = [];
let mouseParticles = [];
let confettiParticles = [];

// ====== CANVAS RESIZE ======
function resizeCanvas() {
    sparkleCanvas.width = confettiCanvas.width = mouseCanvas.width = window.innerWidth;
    sparkleCanvas.height = confettiCanvas.height = mouseCanvas.height = window.innerHeight;
}
window.addEventListener("resize", resizeCanvas);
resizeCanvas();

// ====== PAGE LOAD ======
window.onload = () => {
    createLoaderHearts();
    simulateLoading();
    playMusic();
};

function playMusic() {
    bgMusic.volume = 0.6;
    bgMusic.play().catch(() => {
        document.addEventListener("click", () => bgMusic.play(), { once: true });
    });
}

// ====== LOADER HEARTS ======
function createLoaderHearts() {
    for (let i = 0; i < 25; i++) {
        const heart = document.createElement("div");
        heart.classList.add("floating-heart");
        heart.style.left = Math.random() * 100 + "vw";
        heart.style.top = Math.random() * 100 + "vh";
        heart.style.fontSize = (12 + Math.random() * 28) + "px";
        heart.style.opacity = Math.random() * 0.8 + 0.2;
        heart.textContent = ["❤️","💖","💕","💘","💞"][Math.floor(Math.random()*5)];
        loaderHearts.appendChild(heart);
    }
}

// ====== LOADER PROGRESS ======
function simulateLoading() {
    let progress = 0;
    const interval = setInterval(() => {
        progress++;
        progressText.textContent = progress + "%";
        if (progress >= 100) {
            clearInterval(interval);
            loader.classList.add("fade-out");
            setTimeout(() => {
                loader.style.display = "none";
                main.classList.remove("hidden");
                createFloatingHearts();
                createSparkles();
                animateMouseTrail();
            }, 1000);
        }
    }, 20);
}

// ====== FLOATING HEARTS ======
function createFloatingHearts() {
    const container = document.getElementById("floatingHearts");
    for (let i = 0; i < 30; i++) {
        const heart = document.createElement("div");
        heart.classList.add("floating-heart");
        heart.style.left = Math.random() * 100 + "vw";
        heart.style.animationDuration = (5 + Math.random() * 5) + "s";
        heart.style.fontSize = (12 + Math.random() * 28) + "px";
        heart.style.opacity = Math.random() * 0.8 + 0.2;
        heart.textContent = ["❤️","💖","💕","💘","💞"][Math.floor(Math.random()*5)];
        container.appendChild(heart);
    }
}

// ====== SPARKLES ======
function createSparkles() {
    for (let i = 0; i < 150; i++) {
        sparkleParticles.push({
            x: Math.random() * sparkleCanvas.width,
            y: Math.random() * sparkleCanvas.height,
            r: Math.random() * 2 + 1,
            alpha: Math.random(),
            dx: (Math.random()-0.5)*0.5,
            dy: (Math.random()-0.5)*0.5
        });
    }
    animateSparkles();
}
function animateSparkles() {
    sparkleCtx.clearRect(0,0,sparkleCanvas.width,sparkleCanvas.height);
    sparkleParticles.forEach(p => {
        sparkleCtx.beginPath();
        sparkleCtx.arc(p.x, p.y, p.r, 0, Math.PI*2);
        sparkleCtx.fillStyle = `rgba(255,255,255,${p.alpha})`;
        sparkleCtx.fill();
        p.x += p.dx;
        p.y += p.dy;
        if(p.x>sparkleCanvas.width)p.x=0;
        if(p.x<0)p.x=sparkleCanvas.width;
        if(p.y>sparkleCanvas.height)p.y=0;
        if(p.y<0)p.y=sparkleCanvas.height;
    });
    requestAnimationFrame(animateSparkles);
}

// ====== MOUSE TRAIL ======
document.addEventListener("mousemove", e => {
    mouseParticles.push({
        x: e.clientX,
        y: e.clientY,
        r: Math.random()*4+2,
        alpha:1,
        dx: (Math.random()-0.5)*0.5,
        dy: (Math.random()-0.5)*0.5
    });
});
function animateMouseTrail() {
    mouseCtx.clearRect(0,0,mouseCanvas.width,mouseCanvas.height);
    for(let i=0;i<mouseParticles.length;i++){
        const p = mouseParticles[i];
        mouseCtx.beginPath();
        mouseCtx.arc(p.x,p.y,p.r,0,Math.PI*2);
        mouseCtx.fillStyle = `rgba(255,255,255,${p.alpha})`;
        mouseCtx.fill();
        p.x += p.dx;
        p.y += p.dy;
        p.alpha -= 0.02;
        if(p.alpha<=0)mouseParticles.splice(i,1);
    }
    requestAnimationFrame(animateMouseTrail);
}

// ====== BUTTON CLICK ======
loveButton.addEventListener("click", () => {
    loveButton.disabled = true;
    showProposal();
    revealGallery();
    revealDanceGIFs();
    startConfetti();
    animatePhotosBeat();
    startGIFDance();
});

// ====== REVEAL GALLERY ======
function revealGallery() {
    gallery.classList.remove("hidden");
    photoImgs.forEach((photo,i)=>{
        photo.style.opacity = 0;
        setTimeout(()=>{
            photo.style.transition = "opacity 1.5s ease, transform 1.5s ease";
            photo.style.opacity = 1;
        }, i*300);
    });
}

// ====== REVEAL GIFS ======
function revealDanceGIFs() {
    danceGifContainer.classList.remove("hidden");
}

// ====== PROPOSAL TYPING ======
function showProposal() {
    const lines = document.querySelectorAll("#proposal .type-line");
    proposal.classList.remove("hidden");
    let lineIndex = 0;
    function typeLine(line) {
        const text = line.getAttribute("data-text");
        let i = 0;
        line.textContent = "";
        line.classList.add("show");
        const cursor = document.createElement("span");
        cursor.classList.add("cursor");
        cursor.textContent = "|";
        line.appendChild(cursor);
        const typing = setInterval(() => {
            if(i<text.length){
                line.textContent = line.textContent.replace("|","") + text.charAt(i) + "|";
                i++;
            } else {
                clearInterval(typing);
                line.textContent = text;
                lineIndex++;
                if(lineIndex<lines.length) setTimeout(()=>typeLine(lines[lineIndex]),200);
            }
        },50);
    }
    typeLine(lines[lineIndex]);
}

// ====== CONFETTI ======
function startConfetti(){
    const colors = ["#ff4d6d","#ff85d4","#ffb3ee","#fff"];
    for(let i=0;i<150;i++){
        confettiParticles.push({
            x: Math.random()*confettiCanvas.width,
            y: Math.random()*confettiCanvas.height- confettiCanvas.height,
            dx: Math.random()*2-1,
            dy: Math.random()*3+2,
            color: colors[Math.floor(Math.random()*colors.length)],
            r: Math.random()*6+4
        });
    }
    animateConfetti();
}
function animateConfetti(){
    confettiCtx.clearRect(0,0,confettiCanvas.width,confettiCanvas.height);
    confettiParticles.forEach((p,i)=>{
        confettiCtx.beginPath();
        confettiCtx.arc(p.x,p.y,p.r,0,Math.PI*2);
        confettiCtx.fillStyle = p.color;
        confettiCtx.fill();
        p.x+=p.dx;
        p.y+=p.dy;
        if(p.y>confettiCanvas.height) confettiParticles.splice(i,1);
    });
    requestAnimationFrame(animateConfetti);
}

// ====== PHOTO DANCE ======
function animatePhotosBeat(){
    // Photos float slightly
    photoImgs.forEach((photo,i)=>{
        photo.style.animation = `floatPhoto 3s ease-in-out ${i*0.2}s infinite alternate`;
    });
}

// ====== GIF DANCE WITH BEAT ======
let audioCtx, analyser, source, dataArray;
function setupAudioAnalyser() {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    analyser = audioCtx.createAnalyser();
    source = audioCtx.createMediaElementSource(bgMusic);
    source.connect(analyser);
    analyser.connect(audioCtx.destination);
    analyser.fftSize = 256;
    dataArray = new Uint8Array(analyser.frequencyBinCount);
}

function startGIFDance() {
    setupAudioAnalyser();
    audioCtx.resume().then(() => {
        animateDanceGIFs();
    });
}

function animateDanceGIFs() {
    analyser.getByteFrequencyData(dataArray);
    let sum = 0;
    for (let i = 0; i < dataArray.length; i++) sum += dataArray[i];
    const avg = sum / dataArray.length;

    danceGifs.forEach((gif, index) => {
        const scale = 1 + (avg / 300) * (0.3 + index * 0.05);
        gif.style.transform = `scale(${scale})`;
    });

    requestAnimationFrame(animateDanceGIFs);
}
