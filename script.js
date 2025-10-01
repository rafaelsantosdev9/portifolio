import { gsap } from "https://cdn.jsdelivr.net/npm/gsap@3.12.2/index.js";
import { ScrollTrigger } from "https://cdn.jsdelivr.net/npm/gsap@3.12.2/ScrollTrigger.js";

document.addEventListener("DOMContentLoaded", () => {
    
  gsap.registerPlugin(ScrollTrigger);
  

  
  // Inicializa o Lenis
  const lenis = new Lenis();
  lenis.on("scroll",ScrollTrigger.update);
  gsap.ticker.add((time) => {
    lenis.raf(time * 1000)
  });
  gsap.ticker.lagSmoothing(0);
  
  // Texto com efeito de máscara
  document.querySelectorAll(".animate-text").forEach((textElement) => {
    textElement.setAttribute("data-text", textElement.textContent.trim());

    ScrollTrigger.create({
      trigger: textElement,
      start: "top 50%",
      end: "bottom 50%",
      scrub: 1,
      onUpdate: (self) => {
        const clipValue = Math.max(0, 100 - self.progress * 100);
        textElement.style.setProperty("--clip-value", `${clipValue}%`);
      },
    });
  });

  ScrollTrigger.create({
    trigger:".services",
    start:"top bottom",
    end: "top top",
    scrub: 1,
    onUpdate: (self) => {
        const headers = document.querySelectorAll(".services-header");
        gsap.set(headers[0], { x: `${100 - self.progress * 100}%` });
        gsap.set(headers[1], { x: `${-100 + self.progress * 100}%` });
        gsap.set(headers[2], { x: `${100 - self.progress * 100}%` });
    },
    
  });
  
  ScrollTrigger.create({
        trigger: ".services",
        start: "top top",
        end: `+=${window.innerHeight * 2}`,
        pin: true,
        scrub: 1,
        pinSpacing: false,
        onUpdate: (self) => {
            const headers = document.querySelectorAll(".services-header");

            if(self.progress <= 0.5){
                const yProgress = self.progress / 0.5;
                gsap.set(headers[0], { y: `${yProgress * 100}%` });
                gsap.set(headers[2], { y: `${yProgress * -100}%` });

                
            } else {
                gsap.set( headers[0], { y: "100%" });
                gsap.set( headers[2], { y: "-100%" });

                const scaleProgress = (self.progress - 0.5) / 0.5;
                const minScale = window.innerWidth <= 1000 ? 0.5 : 0.3;
                const scale = 1 - scaleProgress * (1 - minScale);

                headers.forEach((header) => gsap.set(header, { scale }));
            }
        },
        

    });
    
    
    
});

