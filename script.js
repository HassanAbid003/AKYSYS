
// hero heading and paragraph delayer  
document.addEventListener("DOMContentLoaded", function() {

  let h1Lines = ["Stay Connected", "Stay Social", "Stay You!"];
  let h1LineIndex = 0;
  let h1CharIndex = 0;
  let title = document.getElementById("delay");

  function typeTitle() {
    if (h1LineIndex < h1Lines.length) {
      if (h1CharIndex < h1Lines[h1LineIndex].length) {
        title.innerHTML += h1Lines[h1LineIndex].charAt(h1CharIndex);
        h1CharIndex++;
        setTimeout(typeTitle, 80);
      } else {
        title.innerHTML += "<br>";
        h1LineIndex++;
        h1CharIndex = 0;
        setTimeout(typeTitle, 300);
      }
    } else {
      typeParagraph(); 
    }
  }

  let p = document.getElementById("desc");
  let pText = p.innerHTML;
  let pIndex = 0;
  p.innerHTML = "";

  function typeParagraph() {
    if (pIndex < pText.length) {
      p.innerHTML += pText.charAt(pIndex);
      pIndex++;
      setTimeout(typeParagraph, 20);
    } else {
      typeButton();
    }
  }

  let btn = document.getElementById("btn");
  let btnText = "Get Started";
  let btnIndex = 0;
  btn.innerHTML = "";

  function typeButton() {
    btn.style.visibility = "visible";
    if (btnIndex < btnText.length) {
      btn.innerHTML += btnText.charAt(btnIndex);
      btnIndex++;
      setTimeout(typeButton, 50);
    }
  }
  setTimeout(typeTitle, 100);

});

//-------------------------------- GSAP Animations -----------------------------------


//------------------------------------- Hero GSAP -----------------------------------

gsap.to("#btn", {
  scale: 1.1,       
  boxShadow: "0px 0px 20px rgba(255,84,57,0.6)",
  duration: 0.8,
  repeat: -1,       
  yoyo: true,     
  ease: "power1.inOut"
});

// Hero img + connection img
window.onload = function() {
gsap.to(".float-img", {
  y: 20,       
  duration: 2,
  repeat: -1,
  yoyo: true,
  ease: "sine.inOut"
});
};

//------------------------------ Feature-Section GSAP -------------------------------------

gsap.from(".feature-icon", {
  scrollTrigger: {
    trigger: ".feature-card",
    start: "top 90%"
  },
  y: -10,
  opacity: 0,
  duration: 0.6,
  stagger: 0.1,
  ease: "bounce.out"
});


gsap.registerPlugin(ScrollTrigger);

ScrollTrigger.batch(".feature-card", {
  interval: 0.1,  
  batchMax: 3,    
  onEnter: batch => {
    gsap.to(batch, {
      opacity: 1,
      scale: 1,
      y: 0,
      duration: 0.8,
      stagger: 0.15,
      ease: "power2.out",
      overwrite: true
    });
  },
  start: "top 80%"
});


//------------------------------ Install-Section GSAP -------------------------------------

// for line animation
gsap.from(".number-dash", {
  scrollTrigger: ".number-row",
  scaleX: 0,
  transformOrigin: "left center",
  duration: 1,
  ease: "power2.out"
});


// for boxes
gsap.registerPlugin(ScrollTrigger);

ScrollTrigger.batch(".step-box", {
  interval: 0.1, 
  batchMax: 3,   
  onEnter: batch => {
    gsap.to(batch, {
      opacity: 1,
      y: 0,
      duration: 0.8,
      stagger: 0.15,
      overwrite: true
    });
  },
  start: "top 80%",
});


//------------------------------- testimonial GSAP -------------------------------------

gsap.registerPlugin(ScrollTrigger);

  document.addEventListener('DOMContentLoaded', function() {
    
    // Title 
    gsap.from(".testimonials h2", {
      scrollTrigger: {
        trigger: ".testimonials",
        start: "top 80%",
        toggleActions: "play none none none"
      },
      scale: 0.8,
      opacity: 0,
      duration: 1
    });

    const cards = document.querySelectorAll(".card");
    
    cards.forEach((card, index) => {
      let direction = {};
      if (index % 3 === 0) {
        direction = { x: -100 }; 
      } else if (index % 3 === 1) {
        direction = { x: 100 }; 
      } else {
        direction = { y: 100 }; 
      }
      
      gsap.from(card, {
        scrollTrigger: {
          trigger: card,
          start: "top 85%",
          toggleActions: "play none none none"
        },
        ...direction,
        opacity: 0,
        rotation: index % 2 === 0 ? -5 : 5, 
        duration: 1,
        ease: "back.out(1.2)"
      });
    });

  });

//  See more Button
function toggleCards() {
    const cardsContainer = document.getElementById('cardsContainer');
    const toggleBtn = document.getElementById('toggleBtn');
    
    cardsContainer.classList.toggle('show-all');
    
    if (cardsContainer.classList.contains('show-all')) {
      toggleBtn.textContent = 'See Less';
      
      const extraCards = document.querySelectorAll('.extra-card');
      gsap.from(extraCards, {
        y: 50,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: "power2.out"
      });
    } else {
      toggleBtn.textContent = 'See More';
    }
  }
