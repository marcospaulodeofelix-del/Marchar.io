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

const checkout = document.querySelector("#checkout");
const copyPixButton = document.querySelector("#copy-pix");
const paymentStatus = document.querySelector("#payment-status");
const pixKey = "369.003.288-14";

document.querySelectorAll("[data-open-checkout]").forEach((button) => {
  button.addEventListener("click", () => {
    if (checkout) {
      checkout.showModal();
    }
  });
});

if (copyPixButton) {
  copyPixButton.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(pixKey);
      paymentStatus.textContent = "Chave Pix copiada.";
    } catch {
      paymentStatus.textContent = `Chave Pix: ${pixKey}`;
    }
  });
}
