const appWindow = document.querySelector(".app-window");
const heroVisual = document.querySelector(".hero-visual");

if (appWindow && heroVisual && window.matchMedia("(pointer: fine)").matches) {
  heroVisual.addEventListener("mousemove", (event) => {
    const rect = heroVisual.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    appWindow.style.transform = `perspective(1200px) rotateY(${-5 + x * 3}deg) rotateX(${-y * 3}deg) rotateZ(1deg)`;
  });

  heroVisual.addEventListener("mouseleave", () => {
    appWindow.style.transform = "perspective(1200px) rotateY(-5deg) rotateZ(1deg)";
  });
}
