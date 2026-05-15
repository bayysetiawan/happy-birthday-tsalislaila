/* MUSIC */

const music =
document.getElementById("bgMusic");

/* SOUND */

function playSound(id){

  const sound =
  document.getElementById(id);

  sound.currentTime = 0;

  sound.play();

}

/* FLOWERS */

const flowers =
document.getElementById("flowers");

const flowerImages = [

  "images/flower1.png",
  "images/flower2.png",
  "images/flower3.png"

];

for(let i=0;i<40;i++){

  const flower =
  document.createElement("img");

  flower.src =
  flowerImages[
    Math.floor(
      Math.random() *
      flowerImages.length
    )
  ];

  flower.classList.add("flower");

  flower.style.left =
  Math.random()*100 + "vw";

  flower.style.animationDuration =
  8 + Math.random()*10 + "s";

  flower.style.animationDelay =
  Math.random()*5 + "s";

  flower.style.width =
  35 + Math.random()*40 + "px";

  flowers.appendChild(flower);

}

/* START */

const startBtn =
document.getElementById("startBtn");

const startScreen =
document.getElementById("start-screen");

const loadingScreen =
document.getElementById("loading-screen");

loadingScreen.style.display =
"none";

startBtn.addEventListener("click",()=>{

  playSound("clickSound");

  music.play();

  gsap.to(startScreen,{

    opacity:0,
    duration:2,

    onComplete:()=>{

      startScreen.style.display =
      "none";

      loadingScreen.style.display =
      "flex";

      startLoading();

    }

  });

});

/* LOADING */

const typingText =
document.getElementById("typing-text");

const lines = [

  "Preparing hugs...",
  "Loading memories...",
  "Decorating cake...",
  "Collecting love...",
  "Printing memories...",
  "Done ♡"

];

let lineIndex = 0;

function typeLine(){

  if(lineIndex < lines.length){

    const p =
    document.createElement("p");

    p.innerText =
    lines[lineIndex];

    p.style.opacity = "0";

    typingText.appendChild(p);

    gsap.to(p,{
      opacity:1,
      duration:1
    });

    lineIndex++;

    setTimeout(typeLine,1200);

  }

}

function startLoading(){

  typeLine();

  setTimeout(()=>{

    gsap.to(loadingScreen,{

      opacity:0,
      duration:2,

      onComplete:()=>{

        loadingScreen.style.display =
        "none";

      }

    });

  },9000);

}

/* CANDLES */

const candlesContainer =
document.getElementById("candles");

for(let i=0;i<10;i++){

  candlesContainer.innerHTML += `

  <div class="candle">
    <div class="flame"></div>
  </div>

  `;

}

const cakeBtn =
document.getElementById("cakeBtn");

const blownCount =
document.getElementById("blownCount");

const openLetterBtn =
document.getElementById("openLetterBtn");

let blown = 0;

cakeBtn.addEventListener("click",()=>{

  playSound("candleSound");

  const flames =
  document.querySelectorAll(".flame");

  if(blown < flames.length){

    gsap.to(flames[blown],{

      opacity:0,
      scale:0,
      duration:1

    });

    blown++;

    blownCount.innerText =
    blown;

  }

  if(blown === 10){

    playSound("confettiSound");

    gsap.to(cakeBtn,{

      opacity:0,
      y:30,
      duration:1.5,

      onComplete:()=>{

        cakeBtn.style.display =
        "none";

        openLetterBtn
        .classList.remove("hidden");

        gsap.to(openLetterBtn,{

          opacity:1,
          y:0,
          duration:2

        });

      }

    });

  }

});

/* LETTER */

const letterSection =
document.getElementById("letterSection");

openLetterBtn.addEventListener("click",()=>{

  playSound("clickSound");

  gsap.to(openLetterBtn,{

    opacity:0,
    y:30,
    duration:1.5,

    onComplete:()=>{

      openLetterBtn.style.display =
      "none";

    }

  });

  letterSection
  .classList.remove("hidden");

  window.scrollTo({

    top:letterSection.offsetTop,
    behavior:"smooth"

  });

});

const topPart =
document.querySelector(".top");

const letter =
document.querySelector(".letter");

const showPhotoBtn =
document.getElementById("showPhotoBtn");

const typedLetter =
document.getElementById("typedLetter");

const message =

`Happy Birthday to the prettiest soul I’ve ever known.

Thank you for always staying beside me and making my world brighter every single day.

I hope your smile never fades and your happiness grows endlessly.

You are one of the best things that ever happened to me ♡`;

topPart.addEventListener("click",()=>{

  playSound("paperSound");

  gsap.to(topPart,{

    rotateX:180,
    duration:2

  });

  gsap.to(letter,{

    top:0,
    duration:3

  });

  setTimeout(()=>{

    typeWriter(message,0);

  },2500);

});

function typeWriter(text,index){

  if(index < text.length){

    typedLetter.innerHTML +=
    text.charAt(index);

    setTimeout(()=>{

      typeWriter(text,index + 1);

    },35);

  }else{

    showPhotoBtn
    .classList.remove("hidden");

    gsap.fromTo(
    showPhotoBtn,

    {
      opacity:0,
      y:50,
      scale:.8
    },

    {
      opacity:1,
      y:0,
      scale:1,

      duration:2.2,
      ease:"power4.out"
    });

  }

}

/* PHOTOS */

const photoSection =
document.getElementById("photoSection");

showPhotoBtn.addEventListener("click",()=>{

  playSound("clickSound");

  gsap.to(showPhotoBtn,{

    opacity:0,
    y:30,
    duration:1.5,

    onComplete:()=>{

      showPhotoBtn.style.display =
      "none";

    }

  });

  photoSection
  .classList.remove("hidden");

  window.scrollTo({

    top:photoSection.offsetTop,
    behavior:"smooth"

  });

  const photos =
  document.querySelectorAll(".photo");

  photos.forEach((photo,index)=>{

    setTimeout(()=>{

      playSound("cameraSound");

      gsap.to(photo,{

        opacity:1,
        y:0,

        rotate:
        Math.random()*10 - 5,

        duration:2.2

      });

    },index * 2000);

  });

  setTimeout(()=>{

    const hugBtn =
    document.getElementById("hugBtn");

    hugBtn.classList.remove("hidden");

    gsap.fromTo(
    hugBtn,

    {
      opacity:0,
      y:40
    },

    {
      opacity:1,
      y:0,
      duration:2
    });

  },18000);

});

/* HUG */

const hugBtn =
document.getElementById("hugBtn");

const hugSection =
document.getElementById("hugSection");

hugBtn.addEventListener("click",()=>{

  playSound("clickSound");

  gsap.to(hugBtn,{

    opacity:0,
    y:30,
    duration:1.5,

    onComplete:()=>{

      hugBtn.style.display =
      "none";

    }

  });

  hugSection
  .classList.remove("hidden");

  window.scrollTo({

    top:hugSection.offsetTop,
    behavior:"smooth"

  });

  gsap.from(".hug-img",{

    scale:0,
    duration:3,

    ease:"elastic.out(1,0.4)"

  });

});