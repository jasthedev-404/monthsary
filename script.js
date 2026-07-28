const btn = document.getElementById("letterBtn");

btn.onclick = () => {

    document.body.classList.add("fade");

    setTimeout(() => {

        window.location = "letter.html";

    },1000);

};

const photos = [
    "images/love.jpg",
    "images/01.jpg",
    "images/02.jpg",
    "images/03.jpg",
    "images/04.jpg",
    "images/05.jpg",
    "images/06.jpg"
];

let currentPhoto = 0;
const slideshow = document.getElementById("slideshow");

setInterval(() => {
    slideshow.style.opacity = "0";

    setTimeout(() => {
        currentPhoto = (currentPhoto + 1) % photos.length;
        slideshow.src = photos[currentPhoto];
        slideshow.style.opacity = "1";
    }, 300);

}, 2000);

const photo = document.getElementById("slideshow");
const secretMessage = document.getElementById("secretMessage");

let photoClicks = 0;

photo.addEventListener("click", () => {

    photoClicks++;

    if(photoClicks === 5){

        secretMessage.classList.add("show");

        setTimeout(() => {
            secretMessage.classList.remove("show");
        },4000);

        photoClicks = 0;
    }

});

// ===== Easter Egg #1 - Konami Code =====

const secretCode = [
    "i",
    "y",
    "o",
    "t"
];

let userCode = [];

document.addEventListener("keydown", (e) => {

    userCode.push(e.key);

    if (userCode.length > secretCode.length) {
        userCode.shift();
    }

    if (JSON.stringify(userCode) === JSON.stringify(secretCode)) {
        activateSecret();
    }

});

function activateSecret() {

    alert("💖 wowwww galing ng babyy ko, iyot ta soon ha^^ 💖");

    document.body.style.transition = "0.8s";
    document.body.style.background =
        "linear-gradient(135deg,#ffd6e7,#ffeef6,#ffd1dc)";

    for(let i=0;i<80;i++){
        createHeart();
    }

}

// ===== Easter Egg #3 - Night Mode =====

const nightMessage = document.getElementById("nightMessage");

document.addEventListener("keydown",(e)=>{

    if(e.key.toLowerCase()=="n"){

        document.body.classList.toggle("night");

        nightMessage.classList.add("show");

        setTimeout(()=>{
            nightMessage.classList.remove("show");
        },3000);

    }

});

// ===== Easter Egg #4 - ILOVEYOU =====

const loveWord = "iloveyoubhe";

let typed = "";

const lovePopup = document.getElementById("lovePopup");

document.addEventListener("keydown",(e)=>{

    typed += e.key.toLowerCase();

    if(typed.length > loveWord.length){
        typed = typed.slice(-loveWord.length);
    }

    if (typed === loveWord) {

    // Restart the animation every time
    lovePopup.classList.remove("show");

    void lovePopup.offsetWidth; // Force browser reflow

    lovePopup.classList.add("show");

    for (let i = 0; i < 80; i++) {
        setTimeout(createHeart, i * 40);
    }

    setTimeout(() => {
        lovePopup.classList.remove("show");
    }, 3500);

    typed = "";
    } 

});

// ===== Easter Egg #5 - Heart Explosion =====

const secretHeart = document.getElementById("secretHeart");
const heartPopup = document.getElementById("heartPopup");

let heartClicks = 0;

secretHeart.addEventListener("click",()=>{

    heartClicks++;

    if(heartClicks>=5){

        heartClicks=0;

        secretHeart.classList.remove("boom");
        void secretHeart.offsetWidth;
        secretHeart.classList.add("boom");

        heartPopup.classList.remove("show");
        void heartPopup.offsetWidth;
        heartPopup.classList.add("show");

        for(let i=0;i<200;i++){

            setTimeout(createHeart,i*15);

        }

    }

});

// ===== Easter Egg #6 - Love Meter =====

const meter = document.getElementById("loveMeter");
const fill = document.getElementById("meterFill");
const meterText = document.getElementById("meterText");
const infiniteLove = document.getElementById("infiniteLove");
console.log(infiniteLove);

let love = 0;
let finished = false;

meter.onclick = () => {
    if (finished) return;

    love += 10;

    fill.style.width = Math.min(love, 100) + "%";
    meterText.innerHTML = love + "%";

    if (love >= 100) {
        finished = true;

        let fake = 100;

        const over = setInterval(() => {

            fake += Math.floor(Math.random() * 300) + 100;

            meterText.innerHTML = fake + "%";

            if (fake >= 5000) {
                clearInterval(over);

                meterText.innerHTML = "∞";

                setTimeout(() => {
                    infiniteLove.classList.add("show");
                    // Hide after 5 seconds
        setTimeout(() => {
            infiniteLove.classList.remove("show");

            love = 0;
            finished = false;
            fill.style.width = "0%";
            meterText.innerHTML = "0%";
        }, 5000);

          }, 1000);

            }

        }, 60);
    }
};

// ===== Easter Egg #7 - Secret Button =====

const secretButton = document.getElementById("secretButton");
const secretQuiz = document.getElementById("secretQuiz");
const secretSurprise = document.getElementById("secretSurprise");
const loveSong = document.getElementById("loveSong");

const monthsaryInput = document.getElementById("monthsaryInput");
const unlockBtn = document.getElementById("unlockBtn");
const quizMessage = document.getElementById("quizMessage");
const closeSurprise = document.getElementById("closeSurprise");
const closeQuiz = document.getElementById("closeQuiz");
let wrongAttempts = 0;
let heartInterval;

secretButton.onclick = () => {
    secretQuiz.classList.add("show");
};

unlockBtn.onclick = () => {

    if(monthsaryInput.value === "2025-01-30"){

        quizMessage.innerHTML = "❤️ Unlocking your surprise...";

        setTimeout(()=>{
            showSecretSurprise();
        },1200);

    }else{

        wrongAttempts++;

        if (wrongAttempts === 1) {

        quizMessage.innerHTML =
        "🥺 Hmm... sure ka mao na ato monthsary?";

        }

        else if (wrongAttempts === 2) {

        quizMessage.innerHTML =
        "😭 babyyyy... sureeee bheeee!!";

        }

        else {

        quizMessage.innerHTML =
        "😤 DAHHHHH!!<br>imo diay kalimtan ato monthsary?!! 💔";

        rainSadEmojis();

        makeButtonRun();

        secretQuiz.classList.add("shake");

        setTimeout(() => {

        secretQuiz.classList.remove("show");
        secretQuiz.classList.remove("shake");

        monthsaryInput.value = "";
        quizMessage.innerHTML = "";

        wrongAttempts = 0;

    },3000);

}

    }

};

function showSecretSurprise(){

    secretQuiz.classList.remove("show");

    setTimeout(()=>{

        secretSurprise.classList.add("show");

        loveSong.currentTime = 0;
        loveSong.play();

        // Start hearts
        heartInterval = setInterval(createHeart, 300);

    },600);

}

function resetSecret(){

    monthsaryInput.value = "";
    quizMessage.innerHTML = "";

}

    closeSurprise.onclick = () => {

    secretSurprise.classList.remove("show");

    loveSong.pause();
    loveSong.currentTime = 0;

    clearInterval(heartInterval);

    monthsaryInput.value = "";
    quizMessage.innerHTML = "";
    wrongAttempts = 0;

};


closeQuiz.onclick = () => {

    secretQuiz.classList.remove("show");

    monthsaryInput.value = "";
    quizMessage.innerHTML = "";

};

function rainSadEmojis(){

    const emojis = ["😭","💔","🙄","😢","😔","😡"];

    for(let i=0;i<35;i++){

        const emoji=document.createElement("div");

        emoji.innerHTML=
        emojis[Math.floor(Math.random()*emojis.length)];

        emoji.className="sadRain";

        emoji.style.left=Math.random()*100+"vw";

        emoji.style.animationDuration=
        (Math.random()*2+2)+"s";

        document.body.appendChild(emoji);

        setTimeout(()=>{
            emoji.remove();
            document.querySelector(".quizBox").onmousemove = null;

            unlockBtn.style.left = "0px";
            unlockBtn.style.top = "0px";
        },4000);

    }

}

function makeButtonRun(){

    const btn = document.getElementById("unlockBtn");
    const box = document.querySelector(".quizBox");

    btn.style.position = "relative";

    let x = 0;
    let y = 0;

    box.onmousemove = (e)=>{

        const btnRect = btn.getBoundingClientRect();

        const btnCenterX = btnRect.left + btnRect.width/2;
        const btnCenterY = btnRect.top + btnRect.height/2;

        const dx = btnCenterX - e.clientX;
        const dy = btnCenterY - e.clientY;

        const distance = Math.sqrt(dx*dx + dy*dy);

        if(distance < 140){

            const angle = Math.atan2(dy, dx);

            x += Math.cos(angle) * 40;
            y += Math.sin(angle) * 40;

            // Keep inside popup
            x = Math.max(-80, Math.min(80, x));
            y = Math.max(-50, Math.min(50, y));

            btn.style.left = x + "px";
            btn.style.top = y + "px";
        }

    };

}

function createHeart(){

    const heart = document.createElement("div");

    heart.innerHTML = "❤️";

    heart.className = "floatingHeart";

    heart.style.left = Math.random()*100 + "vw";

    heart.style.animationDuration =
        (Math.random()*3+4)+"s";

    document.body.appendChild(heart);

    setTimeout(()=>{
        heart.remove();
    },7000);

}