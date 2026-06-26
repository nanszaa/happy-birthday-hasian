// ==========================================
// HAPPY BIRTHDAY WEBSITE
// by Dinan ❤️
// ==========================================

// ===============================
// ELEMENT
// ===============================

const loadingScreen = document.getElementById("loadingScreen");
const welcomeSection = document.getElementById("welcomeSection");
const passwordSection = document.getElementById("passwordSection");
const giftSection = document.getElementById("giftSection");
const heroSection = document.getElementById("heroSection");

const startBtn = document.getElementById("startBtn");
const checkPassword = document.getElementById("checkPassword");
const passwordInput = document.getElementById("password");
const errorText = document.getElementById("errorText");
const giftBox = document.getElementById("giftBox");

const floatingHearts = document.getElementById("floating-hearts");

const blowBtn = document.getElementById("blowBtn");
const cake = document.getElementById("cake");
const bgMusic = document.getElementById("bgMusic");

// ===============================
// PASSWORD
// ===============================

const PASSWORD = [
    "01-12-2025",
    "01/12/2025",
    "01122025"
];

// ===============================
// LOADING
// ===============================

window.addEventListener("load", () => {

    setTimeout(() => {

        loadingScreen.classList.add("hidden");
        welcomeSection.classList.remove("hidden");

    }, 2500);

});

// ===============================
// WELCOME
// ===============================

startBtn.addEventListener("click", () => {

    bgMusic.play().catch(() => {});

    welcomeSection.classList.add("hidden");

    passwordSection.classList.remove("hidden");

});

// ===============================
// PASSWORD CHECK
// ===============================

checkPassword.addEventListener("click", checkPass);

passwordInput.addEventListener("keypress", function(e){

    if(e.key==="Enter"){

        checkPass();

    }

});

function checkPass(){

    const input = passwordInput.value.trim();

    if(PASSWORD.includes(input)){

        errorText.classList.add("hidden");

        passwordSection.classList.add("hidden");

        giftSection.classList.remove("hidden");

    }else{

        errorText.classList.remove("hidden");

        passwordInput.animate([

            {transform:"translateX(-10px)"},
            {transform:"translateX(10px)"},
            {transform:"translateX(-10px)"},
            {transform:"translateX(10px)"},
            {transform:"translateX(0px)"}

        ],{

            duration:450

        });

    }

}

// ===============================
// GIFT
// ===============================

giftBox.addEventListener("click", ()=>{

    giftBox.innerHTML="💖";

    giftBox.animate([

        {transform:"scale(1) rotate(0deg)"},
        {transform:"scale(1.4) rotate(20deg)"},
        {transform:"scale(1)"}

    ],{

        duration:700

    });

    setTimeout(()=>{

        giftSection.classList.add("hidden");

        heroSection.classList.remove("hidden");

        heroSection.scrollIntoView({

            behavior:"smooth"

        });

        launchHearts();

    },900);

});

// ==========================================
// FLOATING HEARTS
// ==========================================

function createHeart() {

    const heart = document.createElement("div");

    heart.className = "heart";

    const emojis = [
        "💖",
        "💕",
        "💗",
        "🩷",
        "✨",
        "🤍"
    ];

    heart.innerHTML =
        emojis[Math.floor(Math.random() * emojis.length)];

    heart.style.left =
        Math.random() * 100 + "vw";

    heart.style.fontSize =
        (18 + Math.random() * 18) + "px";

    heart.style.animationDuration =
        (5 + Math.random() * 4) + "s";

    floatingHearts.appendChild(heart);

    setTimeout(() => {

        heart.remove();

    }, 9000);

}

setInterval(createHeart, 450);

// ==========================================
// HERO EFFECT
// ==========================================

function launchHearts() {

    for (let i = 0; i < 30; i++) {

        setTimeout(() => {

            createHeart();

        }, i * 80);

    }

}

// ==========================================
// BLOW CANDLE
// ==========================================

blowBtn.addEventListener("click", () => {

    cake.innerHTML = "🎂✨";

    blowBtn.innerHTML = "🎉 Yeay!!";

    blowBtn.disabled = true;

    launchHearts();

    setTimeout(() => {

        alert(
`🎉 Happy Birthday Hasian ❤️

Semoga panjang umur,
selalu sehat,
selalu bahagia,
dan semoga semua impianmu tercapai.

Love you forever ❤️

- Dinan`
        );

    }, 600);

});

// ==========================================
// FLAMINGO EASTER EGG
// ==========================================

const flamingos = document.querySelectorAll(".flamingo");

let flamingoClick = 0;

flamingos.forEach((item) => {

    item.addEventListener("click", () => {

        flamingoClick++;

        if (flamingoClick >= 5) {

            alert("🦩 WKWKWK ketahuan suka pencet flamingonya yaa ❤️");

            flamingoClick = 0;

        }

    });

});

// ==========================================
// FADE SECTION ON SCROLL
// ==========================================

const sections = document.querySelectorAll("section");

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.animate(

                [
                    {
                        opacity: 0,
                        transform: "translateY(40px)"
                    },
                    {
                        opacity: 1,
                        transform: "translateY(0)"
                    }

                ],
                {
                    duration: 700,
                    fill: "forwards"
                }

            );

        }

    });

}, {

    threshold: 0.15

});

sections.forEach(section => {

    observer.observe(section);

});

// ==========================================
// SCROLL TO LETTER
// ==========================================

setTimeout(() => {

    const hero = document.getElementById("heroSection");

    hero.addEventListener("click", () => {

        document.getElementById("letterSection")
            .scrollIntoView({

                behavior: "smooth"

            });

    });

}, 1000);

// ==========================================
// CONSOLE MESSAGE ❤️
// ==========================================

console.log("%c❤️ Happy Birthday Hasian ❤️",
"font-size:24px;color:#ff4f8b;font-weight:bold;");

console.log("%cWebsite dibuat penuh cinta oleh Dinan 🦩",
"font-size:14px;color:#666;");