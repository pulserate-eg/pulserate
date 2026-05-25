// 3D Ambient Background using Three.js

const canvas = document.getElementById('bg-canvas');

// Scene Setup
const scene = new THREE.Scene();

// Camera Setup
const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1000);
camera.position.z = 300;

// Renderer Setup
const renderer = new THREE.WebGLRenderer({ canvas: canvas, alpha: true, antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

// ==========================================
// 1. Pulsing Data Globe (Abstract Continents)
// ==========================================

// Create base geometry to get points from
const radius = 120;
const globeGeometry = new THREE.IcosahedronGeometry(radius, 4); // Detail level 4 gives a nice point distribution
const positions = globeGeometry.attributes.position.array;

const particleCount = positions.length / 3;
const colors = new Float32Array(particleCount * 3);
const sizes = new Float32Array(particleCount);

const colorCyan = new THREE.Color('#00ffcc');
const colorEmerald = new THREE.Color('#50c878');

for (let i = 0; i < particleCount; i++) {
    // Mix colors procedurally to create "zones"
    const x = positions[i * 3];
    const y = positions[i * 3 + 1];
    const z = positions[i * 3 + 2];
    
    // Abstract continent noise-like selection
    // Remove some points to create "oceans" and leave "continents"
    const noise = Math.sin(x * 0.05) + Math.cos(y * 0.05) + Math.sin(z * 0.05);
    
    if (noise < -0.2) {
        sizes[i] = 0; // Hide these to form oceans
    } else {
        sizes[i] = Math.random() * 2 + 1; // Base size
    }

    // Assign base color
    const mixedColor = colorCyan.clone().lerp(colorEmerald, Math.random());
    colors[i * 3] = mixedColor.r;
    colors[i * 3 + 1] = mixedColor.g;
    colors[i * 3 + 2] = mixedColor.b;
}

const particlesGeometry = new THREE.BufferGeometry();
particlesGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
particlesGeometry.setAttribute('customColor', new THREE.BufferAttribute(colors, 3));
particlesGeometry.setAttribute('size', new THREE.BufferAttribute(sizes, 1));

// Custom Shader for Pulsing Effect
const vertexShader = `
    uniform float uTime;
    uniform float uVipMix;
    attribute vec3 customColor;
    attribute float size;
    varying vec3 vColor;
    varying float vAlpha;

    void main() {
        // Neon Gold Color
        vec3 vipColor = vec3(1.0, 0.843, 0.0); 
        vColor = mix(customColor, vipColor, uVipMix);
        
        vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
        
        // Pulse based on time and position to create waves
        float pulse = sin(uTime * 2.0 + position.x * 0.05 + position.y * 0.05) * 0.5 + 0.5;
        vAlpha = 0.3 + pulse * 0.7; // Opacity pulses between 0.3 and 1.0

        gl_PointSize = size * (1.0 + pulse) * (300.0 / -mvPosition.z);
        gl_Position = projectionMatrix * mvPosition;
    }
`;

const fragmentShader = `
    varying vec3 vColor;
    varying float vAlpha;
    void main() {
        // Circular soft particles
        float r = 0.5;
        vec2 uv = gl_PointCoord.xy - vec2(0.5);
        if (length(uv) > r) discard;

        gl_FragColor = vec4(vColor, vAlpha * 0.8);
    }
`;

const particlesMaterial = new THREE.ShaderMaterial({
    uniforms: {
        uTime: { value: 0 },
        uVipMix: { value: 0 }
    },
    vertexShader: vertexShader,
    fragmentShader: fragmentShader,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending
});

const dataGlobe = new THREE.Points(particlesGeometry, particlesMaterial);
scene.add(dataGlobe);

// Tilt the globe slightly
dataGlobe.rotation.z = 0.2;
dataGlobe.rotation.x = 0.1;

// ==========================================
// 2. Floating Currency Symbols (Light Trails)
// ==========================================

const symbols = ['$', '€', '£', '¥', '₹', 'د.إ', '﷼'];
const symbolCount = 30; // Max symbols on screen
const sprites = [];

// Helper to create a texture from text
function createTextTexture(text) {
    const canvas = document.createElement('canvas');
    canvas.width = 64;
    canvas.height = 64;
    const ctx = canvas.getContext('2d');
    
    ctx.fillStyle = 'rgba(255, 255, 255, 0)';
    ctx.fillRect(0, 0, 64, 64);
    
    // Choose cyan or emerald randomly
    ctx.fillStyle = Math.random() > 0.5 ? '#00ffcc' : '#50c878';
    ctx.font = 'bold 40px Outfit, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    
    // Add glow
    ctx.shadowColor = ctx.fillStyle;
    ctx.shadowBlur = 10;
    
    ctx.fillText(text, 32, 32);
    
    const texture = new THREE.CanvasTexture(canvas);
    return texture;
}

const symbolTextures = symbols.map(sym => createTextTexture(sym));

for (let i = 0; i < symbolCount; i++) {
    const texture = symbolTextures[Math.floor(Math.random() * symbolTextures.length)];
    const material = new THREE.SpriteMaterial({ 
        map: texture, 
        transparent: true, 
        opacity: 0,
        blending: THREE.AdditiveBlending
    });
    const sprite = new THREE.Sprite(material);
    
    // Randomize initial positions
    resetSprite(sprite, true);
    
    sprites.push({
        mesh: sprite,
        speed: Math.random() * 0.5 + 0.2,
        life: Math.random() * Math.PI * 2 // Use for sin wave fading
    });
    
    scene.add(sprite);
}

function resetSprite(sprite, initial = false) {
    // Start from the globe's surface randomly
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos((Math.random() * 2) - 1);
    
    const startRadius = radius + 10;
    sprite.position.x = startRadius * Math.sin(phi) * Math.cos(theta);
    sprite.position.y = startRadius * Math.sin(phi) * Math.sin(theta);
    
    // If initial setup, scatter them along Z. Otherwise, start near globe.
    sprite.position.z = initial ? (Math.random() * 250) : (startRadius * Math.cos(phi));
    
    const scale = Math.random() * 8 + 4;
    sprite.scale.set(scale, scale, 1);
    sprite.material.opacity = 0;
}

// ==========================================
// 3. Animation Loop & Responsiveness
// ==========================================

const clock = new THREE.Clock();

// Target VIP mix for interpolation
let targetVipMix = 0;

// Listen for VIP toggle
window.addEventListener('vipModeToggled', (e) => {
    targetVipMix = e.detail ? 1.0 : 0.0;
});

function animate() {
    requestAnimationFrame(animate);
    
    const elapsedTime = clock.getElapsedTime();

    // Rotate globe slowly
    dataGlobe.rotation.y = elapsedTime * 0.05;
    
    // Lerp VIP color mix
    const currentMix = particlesMaterial.uniforms.uVipMix.value;
    particlesMaterial.uniforms.uVipMix.value += (targetVipMix - currentMix) * 0.05;

    // Update shader time for pulsing
    particlesMaterial.uniforms.uTime.value = elapsedTime;

    // Animate currency symbols
    sprites.forEach(s => {
        // Move towards camera
        s.mesh.position.z += s.speed;
        
        // Add subtle drifting
        s.mesh.position.x += Math.sin(elapsedTime + s.mesh.position.y) * 0.1;
        s.mesh.position.y += Math.cos(elapsedTime + s.mesh.position.x) * 0.1;

        // Update life for fade in/out
        s.life += 0.02;
        
        // Fade in quickly, then fade out as it gets closer to camera
        const distanceToCamera = camera.position.z - s.mesh.position.z;
        if (distanceToCamera < 50) {
            s.mesh.material.opacity = Math.max(0, distanceToCamera / 50);
        } else {
            // Sine wave pulse mixed with distance fade
            s.mesh.material.opacity = (Math.sin(s.life) * 0.3 + 0.5) * 0.8;
        }

        // Reset if passed camera
        if (s.mesh.position.z > camera.position.z) {
            resetSprite(s.mesh);
            s.life = 0;
        }
    });

    renderer.render(scene, camera);
}

// Handle Resize
window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});

// Start animation
animate();
