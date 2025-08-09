
const canvas = document.getElementById('mouseTrackCanvas');
const ctx = canvas.getContext('2d');
let mouseX = 0;
let mouseY = 0;
let trail = []; // Changed to 'let' to allow reassignment during filter
const maxTrailLength = 150; // More particles for a continuous wave effect
const initialParticleSize = 5; // Start particles small
const particleExpandRate = 0.8; // How fast particles expand
const particleFadeRate = 0.008; // How fast particles fade out (slower)

const gradientColors = [
    'hsla(330, 80%, 90%, 0.05)', // Light pinkish
    'hsla(210, 80%, 90%, 0.05)', // Light bluish
    'hsla(50, 80%, 90%, 0.05)'   // Light yellowish
];

// Set canvas dimensions
function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

// Update mouse coordinates on move
window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    // Add new particle with initial small size and full opacity
    trail.push({ x: mouseX, y: mouseY, size: initialParticleSize, opacity: 1 });
});

// Animation loop for the wavy trail
function animateTrail() {
    // Clear canvas completely to prevent artifacting from ⁠ lighter ⁠ composite operation
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Draw a subtle, static background layer
    const bgGradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
    bgGradient.addColorStop(0, '#f7f3e9'); // Soft cream
    bgGradient.addColorStop(1, '#ffe0b2'); // Light peach
    ctx.fillStyle = bgGradient;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Update and draw trail particles/segments
    for (let i = 0; i < trail.length; i++) {
        const p = trail[i];
        p.opacity -= particleFadeRate; // Fade out gradually
        p.size += particleExpandRate; // Expand over time

        p.opacity = Math.max(0, p.opacity); // Ensure opacity doesn't go below 0

        if (p.opacity > 0) {
            ctx.save();
            ctx.globalAlpha = p.opacity;
            ctx.globalCompositeOperation = 'lighter'; // Key for the glowing, overlapping, iridescent effect

            // Create a radial gradient for each particle for a soft glow
            const colorIndex = i % gradientColors.length;
            const baseColor = gradientColors[colorIndex];
            const particleGradient = ctx.createRadialGradient(p.x, p.y, p.size * 0.1, p.x, p.y, p.size);
            
            // Use regex to get rid of the '0.05' alpha for inner colors, making them brighter
            particleGradient.addColorStop(0, baseColor.replace(/,\s*0\.\d+\)$/, ', 0.5)')); // Brighter center
            particleGradient.addColorStop(0.5, baseColor.replace(/,\s*0\.\d+\)$/, ', 0.2)')); // Mid-opacity
            particleGradient.addColorStop(1, baseColor.replace(/,\s*0\.\d+\)$/, ', 0)'));   // Transparent edge

            ctx.fillStyle = particleGradient;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
        }
    }

    // Remove dead particles and maintain maxTrailLength
    trail = trail.filter(p => p.opacity > 0 && p.size < Math.max(canvas.width, canvas.height) / 2); // Also remove if too large
    if (trail.length > maxTrailLength) {
        trail = trail.slice(trail.length - maxTrailLength);
    }

    requestAnimationFrame(animateTrail);
}

// Initialize canvas and start animation

window.onload = function() {
    resizeCanvas();
    animateTrail();
};

// Show entered name in the displayName element
function showNames() {
    const toName = document.getElementById('toInput').value.trim();
    const fromName = document.getElementById('fromInput').value.trim();
    const display = document.getElementById('displayName');
    const letterName = document.getElementById('letterName');
    const letterTo = document.getElementById('letterTo');
    if (fromName) {
        display.textContent = `From: ${fromName}`;
        if (letterName) letterName.textContent = `From: ${fromName}`;
    } else {
        display.textContent = '';
        if (letterName) letterName.textContent = '';
    }
    if (toName) {
        if (letterTo) letterTo.textContent = `To: ${toName}`;
    } else {
        if (letterTo) letterTo.textContent = '';
    }
}

// Handle canvas resize
window.addEventListener('resize', resizeCanvas);
                        