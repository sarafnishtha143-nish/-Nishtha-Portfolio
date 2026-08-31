const mouseGlow = document.querySelector(".mouse-glow");

document.addEventListener("mousemove", function (event) {

    // Move the main glow
    mouseGlow.style.left = event.clientX + "px";
    mouseGlow.style.top = event.clientY + "px";

    // Create a star
    const star = document.createElement("span");

    star.classList.add("mouse-star");

    // Random size
    const size = Math.random() * 6 + 3;

    star.style.width = size + "px";
    star.style.height = size + "px";

    // Position near mouse
    const offsetX = (Math.random() - 0.5) * 80;
    const offsetY = (Math.random() - 0.5) * 80;

    star.style.left = event.clientX + offsetX + "px";
    star.style.top = event.clientY + offsetY + "px";

    // Add to page
    document.body.appendChild(star);

    // Remove after animation
    setTimeout(() => {
        star.remove();
    }, 1000);

});