let opened = false;
let isTyping = false;

const card = document.getElementById("card");
const heart = document.getElementById("heart");
const message = document.getElementById("message");

const text = `Happy Monthsary MOMMMYYYYYY, BABYYYYYY, BABEEEEEE, BHEEEEEEEEE❤️

Yeheyyyyyy 18 months najud ta together or 1 year and 6 months yeyyyeyyyyyy. Ganahan lng nako iingon bheee na happpy kaaayo ko everyyydayyyyy kayyy ikaw akong nauyab po, imo jud kung ge pili sa tanan² lake na naka ila nimo, online man or real life ehehe, swerte kayo ko nimo naka jackpot jud ko og diamond ayyy.

Bitaw bheee dijud ko ka tuo na kita japun after many months, wako nag expect na maabtan ta aning 18 months sag sige ta og away² wala jud ta ni buwag sa usag-usa^^ unta sa mo abot na years inani japun ta^^ healthy with bastos gamay hehehe gamay lng kay ldr paman hehe, katong mga days na nag vcs ta iloveeittt so muchhhh samot natong virtual suh nimo ako dih og ge lulu nimooo ma feel jud nako bheeee, unta soon mabuhat nato nato huhuhu dina ko ka huwattt:<. sorry babyyy ha naapil nakog nig ingon ara na part:< ganahan nako iingon tanan unsay na feel nako po. aym sowwy mommmy

niceee kayo ako pag greet karunHAHAHAHA with effort judHAHAHAHA charrrrr schock ako babyyy noh? (basin wala diay to na shock huhuhuhu ulawa) nag pa tabang ko ni chat gpt ani bhee hehehe sayang wala kayo koy ma butang na mga pics nato:< pero daghan nig mga secrets bhee ang kani ge himo nako hehehe, pag type² lng og mga words na gamiton nako permi og pang click ara sa katong pers na kuan sa website.

Anyways babyy, kada adlaw para nako kay permi speacial bhee kay uyab man ta hehehe, thank you kay permi ka naa nako pero ko nimo sabton, if mag rant ko kay maminaw jud ka tas mag hilak² pud apilHAHAHAHA thank you pud bheee kay permi ko nimo ipa smile sa chat ehehe ipa katawa, ipa in heat^^, ipa luod or ipa sea lost, sag unsa pana na problema ato ma sugatan bheee dijud ko mo undang nimo, katong ge ingon nimo na mas maka focus ks sa studies nimo pag wala kay uyab:< na sad jud kog pag ayo ato ayyHAHAHA nag libog ko unsa akong e chat ato kay basin nyag masayop kog chat dili na noon ka:< pero dijud ko mo undang og love sa imo sag wala nata^^ nag promise nako sakong selp na dili nako mangitag lain, ikaw na akong last na babae e loveeeee.
I love you more than words can explain.
esmeringhoy!

Char englishhh daw ohhHAHAHAHA
sticker ni babyy:

Happy 18th monthsary babyy, I hope you like it ra^^ I did my best raba ani hehehe

ILOVEEEYOUUUUSOOMUCHHHHHH MOMMMY, BABYYYY, BABEEEE, BHEEEEE, WIFEYYYYYY, ASAWAAAA KOOOOO, LOVEEEEE, MAHALLLLLLL ILOVEEEEYOUUUUUALWAYSSSSS❤️

ikaw rajud akong ge love inani og ikaw ra akong e love permi^^, akoa raka babyyy ha, iloveeeyouuuuualwaysss po.

-Your short king 💍❤️`;

heart.onclick = () => {

    if (opened) return;

    opened = true;

    card.classList.add("open");

    setTimeout(() => {
        typeWriter();
    },700);

}

function typeWriter(){

    if (isTyping) return;

    isTyping = true;

    message.textContent = "";

    let i = 0;

    function type(){

        if(i >= text.length){
            return;
        }

        message.textContent += text.charAt(i);

        // Auto-scroll while typing
        message.scrollTop = message.scrollHeight;

        let speed = 28;

        const current = text.charAt(i);

        if(current === ",") speed = 180;
        else if(current === ".") speed = 350;
        else if(current === "!") speed = 350;
        else if(current === "?") speed = 350;
        else if(current === "\n") speed = 220;

        i++;

        setTimeout(type, speed);

    }

    type();

}

typing();

function createHeart(){

const heart=document.createElement("div");

heart.className="floating-heart";

heart.innerHTML="💖";

heart.style.left=Math.random()*100+"vw";

heart.style.bottom="-30px";

heart.style.animationDuration=4+Math.random()*4+"s";

document.getElementById("floating-hearts").appendChild(heart);

setTimeout(()=>{

heart.remove();

},8000);

}

setInterval(createHeart,800);

function goBack() {
    window.location.href = "index.html";
}