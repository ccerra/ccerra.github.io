document.addEventListener("DOMContentLoaded", () => {

    // DOM elements
    const cursor = document.querySelector(".custom-cursor");
    const particleContainer = document.querySelector(".sparkles-container");

    // Validate required elements
    if (!cursor || !particleContainer) {
        console.error("Cursor or particle container not found.");
        return;
    }

    // Generate a random number within a range
    const getRandomValue = (min, max) => {
        return min + Math.random() * (max - min);
    };

    // Create a golden particle
    const createParticle = (x, y) => {
        const particle = document.createElement("span");

        // Select particle type
        particle.className = Math.random() > 0.7
            ? "gold-star"
            : "gold-dust";

        // Set particle position
        particle.style.left = `${x}px`;
        particle.style.top = `${y}px`;

        // Set random movement
        particle.style.setProperty(
            "--drift-x",
            `${getRandomValue(-45, 45)}px`
        );

        particle.style.setProperty(
            "--drift-y",
            `${getRandomValue(-45, 45)}px`
        );

        // Set random animation duration
        particle.style.setProperty(
            "--duration",
            `${getRandomValue(0.6, 1.4)}s`
        );

        // Set random particle size
        const size = getRandomValue(3, 12);

        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;

        // Add particle to the container
        particleContainer.appendChild(particle);

        // Remove particle after animation
        particle.addEventListener("animationend", () => {
            particle.remove();
        }, { once: true });
    };

    // Update cursor position and generate particles
    document.addEventListener("mousemove", (event) => {
        const { clientX: x, clientY: y } = event;

        cursor.style.left = `${x}px`;
        cursor.style.top = `${y}px`;

        // Generate two particles per mouse movement
        for (let i = 0; i < 2; i++) {
            createParticle(x, y);
        }
    });

    // Hide cursor when leaving the browser window
    document.addEventListener("mouseout", (event) => {
        if (!event.relatedTarget) {
            cursor.style.opacity = "0";
        }
    });

    // Show cursor when returning to the browser window
    document.addEventListener("mouseover", () => {
        cursor.style.opacity = "1";
    });

});