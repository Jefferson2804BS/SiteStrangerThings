gsap.registerPlugin(ScrollTrigger, ScrollSmoother, SplitText);

ScrollSmoother.create({
  smooth: 1.5,
  effects: true,
});

function animPage() {
  gsap.from("hero", {
    opacity: 0,
    duration: 1,
  });

  gsap.from("picture:nth-child(2)", {
    y: 60,
    duration: 2,
  });

  gsap.from("picture:nth-child(1)", {
    y: -60,
    duration: 2,
  });

  gsap.from(".card", {
    opacity: 0,
    filter: "blur(10px)",
    stagger: 0.3,
    ScrollTrigger: {
      trigger: ".cards",
      start: "0% 80%",
      end: "100% 70%",
      scrub: true,
    },
  });

  gsap.from(".secaoObrigado ul li", {
    opacity: 0,
    x: 40,
    filter: "blur(10px)",
    duration: 1,
    stagger: 0.03,
    ScrollTrigger: {
      trigger: ".secaoObrigado ul",
      start: "0% 80%",
      end: "100% 50%",
      scrub: true,
    },
  });

  gsap.from("footer", {
    y: "-30%",
    immediateRender: false,
    ScrollTrigger: {
      trigger: ".secaoObrigado ul",
      start: "0% 80%",
      scrub: true,
      invalidateOnRefresh: true,
      end: "100% 100%",
    },
  });

  const gta = document.querySelectorAll(".ta");

  gta.forEach((tus) => {
    const splits = SplitText.create(tus, {
      type: "words, chars",
      mask: "line",
    });

    gsap.from(splits.chars, {
      y: 40,
      opacity: 0,
      duration: 0.3,
      stagger: 0.03,
      ScrollTrigger: {
        trigger: tus,
        markers: true,
      },
    });
  });
}

const tl = gsap.timeline({
  onComplete() {
    animPage();
    gsap.to("#preloader", {
      opacity: 0,
      display: "none",
    });
  },
});

tl.to("#preloader path", {
  duration: 1,
  strokeDashoffset: 0,
});

tl.to("preloader path", {
  fill: rgb(168, 19, 19),
  duration: 0.5,
  strokeDashoffset: 0,
});
