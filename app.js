// Vintage Camera App - Main JavaScript

// Camera Database
const cameras = [
    {
        id: "contax_s_1949",
        name: "Contax S",
        year: 1949,
        category: "Early SLR",
        description: "First SLR with pentaprism viewfinder",
        features: ["Pentaprism viewfinder", "Unreversed eye-level viewing", "42mm screw mount"],
        filter: {
            contrast: 1.2,
            saturation: 0.85,
            grain: 0.4,
            vignette: 0.3,
            tone: "warm",
            sharpness: 0.9
        },
        icon: "📷",
        badge: "Pioneer"
    },
    {
        id: "hasselblad_1600f",
        name: "Hasselblad 1600F",
        year: 1948,
        category: "Medium Format",
        description: "First mainstream medium-format SLR",
        features: ["Medium format", "Modular system design", "Foundation of V-system"],
        filter: {
            contrast: 1.3,
            saturation: 1.1,
            grain: 0.2,
            vignette: 0.15,
            tone: "neutral",
            sharpness: 1.2,
            aspectRatio: "1:1"
        },
        icon: "🎞️",
        badge: "Medium Format"
    },
    {
        id: "leica_m3",
        name: "Leica M3",
        year: 1954,
        category: "Rangefinder",
        description: "Pinnacle of rangefinder design",
        features: ["0.91x viewfinder magnification", "63mm effective base length", "Precision street photography"],
        filter: {
            contrast: 1.4,
            saturation: 0.9,
            grain: 0.35,
            vignette: 0.25,
            tone: "bw",
            sharpness: 1.3,
            highlights: -0.2
        },
        icon: "🎯",
        badge: "Street Legend"
    },
    {
        id: "hasselblad_500cm",
        name: "Hasselblad 500C/M",
        year: 1957,
        category: "Medium Format",
        description: "Definitive medium format camera",
        features: ["6×6cm square format", "Carl Zeiss optics", "Used in space photography"],
        filter: {
            contrast: 1.35,
            saturation: 1.15,
            grain: 0.15,
            vignette: 0.1,
            tone: "zeiss",
            sharpness: 1.4,
            aspectRatio: "1:1"
        },
        icon: "🚀",
        badge: "Space Camera"
    },
    {
        id: "nikon_f",
        name: "Nikon F",
        year: 1959,
        category: "Professional SLR",
        description: "First truly professional SLR",
        features: ["Modular design", "Professional standard", "F-mount system"],
        filter: {
            contrast: 1.25,
            saturation: 0.95,
            grain: 0.3,
            vignette: 0.2,
            tone: "natural",
            sharpness: 1.1
        },
        icon: "🏆",
        badge: "Pro Standard"
    },
    {
        id: "kodak_instamatic",
        name: "Kodak Instamatic",
        year: 1963,
        category: "Point & Shoot",
        description: "50 million units sold",
        features: ["126 cartridge film", "Point-and-shoot simplicity", "Mass market appeal"],
        filter: {
            contrast: 1.1,
            saturation: 1.2,
            grain: 0.5,
            vignette: 0.4,
            tone: "kodak",
            sharpness: 0.7,
            lightLeaks: 0.3
        },
        icon: "📸",
        badge: "Snapshot King"
    },
    {
        id: "pentax_k1000",
        name: "Pentax K1000",
        year: 1976,
        category: "Student SLR",
        description: "Student/beginner SLR",
        features: ["All-manual operation", "Educational camera", "Extremely reliable"],
        filter: {
            contrast: 1.15,
            saturation: 0.9,
            grain: 0.35,
            vignette: 0.25,
            tone: "neutral",
            sharpness: 1.0
        },
        icon: "🎓",
        badge: "Student's Choice"
    },
    {
        id: "canon_ae1",
        name: "Canon AE-1",
        year: 1976,
        category: "Consumer SLR",
        description: "Democratized advanced features",
        features: ["Shutter priority automation", "Best-selling SLR", "Electronic features"],
        filter: {
            contrast: 1.2,
            saturation: 1.0,
            grain: 0.25,
            vignette: 0.15,
            tone: "canon",
            sharpness: 1.05
        },
        icon: "⚡",
        badge: "Game Changer"
    },
    {
        id: "polaroid_sx70",
        name: "Polaroid SX-70",
        year: 1972,
        category: "Instant",
        description: "Revolutionary folding instant camera",
        features: ["Instant development", "Folding SLR design", "Soft, dreamy qualities"],
        filter: {
            contrast: 0.9,
            saturation: 1.3,
            grain: 0.2,
            vignette: 0.5,
            tone: "polaroid",
            sharpness: 0.6,
            blurEdges: 0.4,
            colorShift: "cyan"
        },
        icon: "🌈",
        badge: "Instant Magic"
    },
    {
        id: "minolta_maxxum_7000",
        name: "Minolta Maxxum 7000",
        year: 1985,
        category: "Autofocus SLR",
        description: "First fully integrated autofocus SLR",
        features: ["Built-in AF system", "Popularized autofocus", "Consumer friendly"],
        filter: {
            contrast: 1.18,
            saturation: 1.05,
            grain: 0.2,
            vignette: 0.1,
            tone: "80s",
            sharpness: 1.15
        },
        icon: "🎯",
        badge: "AF Pioneer"
    },
    {
        id: "canon_eos_650",
        name: "Canon EOS 650",
        year: 1987,
        category: "Autofocus SLR",
        description: "First EOS autofocus SLR",
        features: ["Electronic EF mount", "Ultrasonic motor focusing", "Modern electronics"],
        filter: {
            contrast: 1.22,
            saturation: 1.08,
            grain: 0.18,
            vignette: 0.08,
            tone: "vivid",
            sharpness: 1.2
        },
        icon: "🔧",
        badge: "EOS Era"
    },
    {
        id: "nikon_d1",
        name: "Nikon D1",
        year: 1999,
        category: "Digital SLR",
        description: "First affordable professional DSLR",
        features: ["2.6MP CCD sensor", "Digital revolution starter", "Professional grade"],
        filter: {
            contrast: 1.15,
            saturation: 0.95,
            grain: 0.1,
            vignette: 0.05,
            tone: "digital",
            sharpness: 0.9,
            digitalNoise: 0.3
        },
        icon: "💾",
        badge: "Digital Pioneer"
    },
    {
        id: "canon_eos_d30",
        name: "Canon EOS D30",
        year: 2000,
        category: "Digital SLR",
        description: "First consumer digital SLR from Canon",
        features: ["3.1MP CMOS sensor", "In-house sensor tech", "Consumer oriented"],
        filter: {
            contrast: 1.18,
            saturation: 1.02,
            grain: 0.08,
            vignette: 0.03,
            tone: "canon_digital",
            sharpness: 0.95,
            digitalNoise: 0.25
        },
        icon: "📱",
        badge: "Consumer Digital"
    },
    {
        id: "nikon_d100",
        name: "Nikon D100",
        year: 2002,
        category: "Digital SLR",
        description: "First digital SLR with resounding success",
        features: ["Professional & enthusiast appeal", "Sales success", "Digital maturity"],
        filter: {
            contrast: 1.2,
            saturation: 1.0,
            grain: 0.05,
            vignette: 0.02,
            tone: "natural",
            sharpness: 1.1,
            digitalNoise: 0.15
        },
        icon: "🎖️",
        badge: "Digital Success"
    }
];

// App State
let currentCamera = cameras[0];
let currentStream = null;
let facingMode = 'environment';
let capturedPhotos = [];

// Initialize App
document.addEventListener('DOMContentLoaded', () => {
    setTimeout(() => {
        document.getElementById('loadingScreen').classList.add('hidden');
        initializeApp();
    }, 2000);
});

function initializeApp() {
    loadCameras();
    selectCamera(cameras[0]);
    startCamera();
    setupEventListeners();
}

// Load cameras into carousel
function loadCameras() {
    const carousel = document.getElementById('cameraCarousel');
    carousel.innerHTML = '';

    cameras.forEach((camera, index) => {
        const cameraItem = document.createElement('div');
        cameraItem.className = 'camera-item';
        if (index === 0) cameraItem.classList.add('active');

        cameraItem.innerHTML = `
            <div class="camera-icon">${camera.icon}</div>
            <div class="camera-year">${camera.year}</div>
            <div class="camera-model">${camera.name.split(' ')[0]}</div>
        `;

        cameraItem.onclick = () => selectCamera(camera);
        carousel.appendChild(cameraItem);
    });
}

// Select camera
function selectCamera(camera) {
    currentCamera = camera;

    // Update UI
    document.getElementById('currentCameraName').textContent = camera.name;
    document.getElementById('currentBadge').textContent = camera.badge;

    // Update carousel selection
    const items = document.querySelectorAll('.camera-item');
    items.forEach((item, index) => {
        if (cameras[index].id === camera.id) {
            item.classList.add('active');
        } else {
            item.classList.remove('active');
        }
    });

    // Apply filter settings
    applyFilterSettings(camera.filter);
}

// Apply filter settings
function applyFilterSettings(filter) {
    const video = document.getElementById('cameraFeed');
    const canvas = document.getElementById('filterCanvas');
    const ctx = canvas.getContext('2d');

    // Apply CSS filters to video
    let filters = [];
    filters.push(`contrast(${filter.contrast})`);
    filters.push(`saturate(${filter.saturation})`);
    filters.push(`brightness(${filter.sharpness || 1})`);

    if (filter.tone === 'bw') {
        filters.push('grayscale(1)');
    } else if (filter.tone === 'warm') {
        filters.push('sepia(0.3)');
    } else if (filter.tone === 'kodak') {
        filters.push('sepia(0.2) hue-rotate(10deg)');
    } else if (filter.tone === 'polaroid') {
        filters.push('sepia(0.1) hue-rotate(20deg)');
    }

    video.style.filter = filters.join(' ');

    // Apply grain overlay
    const grainOverlay = document.getElementById('grainOverlay');
    grainOverlay.style.opacity = filter.grain || 0;

    // Apply vignette
    const vignetteOverlay = document.getElementById('vignetteOverlay');
    vignetteOverlay.style.opacity = filter.vignette || 0;
}

// Start camera
async function startCamera() {
    try {
        const constraints = {
            video: {
                facingMode: facingMode,
                width: { ideal: 1920 },
                height: { ideal: 1080 }
            }
        };

        if (currentStream) {
            currentStream.getTracks().forEach(track => track.stop());
        }

        const stream = await navigator.mediaDevices.getUserMedia(constraints);
        currentStream = stream;

        const video = document.getElementById('cameraFeed');
        video.srcObject = stream;

        // Setup canvas for filter overlay
        const canvas = document.getElementById('filterCanvas');
        canvas.width = video.videoWidth || 1920;
        canvas.height = video.videoHeight || 1080;

    } catch (error) {
        console.error('Error accessing camera:', error);
        alert('Unable to access camera. Please check permissions.');
    }
}

// Capture photo
function capturePhoto() {
    const video = document.getElementById('cameraFeed');
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');

    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;

    // Apply filters to captured image
    ctx.filter = video.style.filter;
    ctx.drawImage(video, 0, 0);

    // Add grain effect if needed
    if (currentCamera.filter.grain > 0) {
        addGrainEffect(ctx, canvas.width, canvas.height, currentCamera.filter.grain);
    }

    // Add vignette effect
    if (currentCamera.filter.vignette > 0) {
        addVignetteEffect(ctx, canvas.width, canvas.height, currentCamera.filter.vignette);
    }

    // Flash effect
    const flashEffect = document.getElementById('flashEffect');
    flashEffect.classList.add('active');
    setTimeout(() => flashEffect.classList.remove('active'), 300);

    // Play shutter sound (simulated)
    playShutterSound();

    // Save photo
    canvas.toBlob(blob => {
        const url = URL.createObjectURL(blob);
        const photo = {
            url: url,
            camera: currentCamera.name,
            timestamp: new Date().toISOString()
        };
        capturedPhotos.push(photo);

        // Download photo
        const a = document.createElement('a');
        a.href = url;
        a.download = `${currentCamera.id}_${Date.now()}.jpg`;
        a.click();
    }, 'image/jpeg', 0.95);
}

// Add grain effect
function addGrainEffect(ctx, width, height, intensity) {
    const imageData = ctx.getImageData(0, 0, width, height);
    const data = imageData.data;

    for (let i = 0; i < data.length; i += 4) {
        const grain = (Math.random() - 0.5) * intensity * 100;
        data[i] += grain;     // Red
        data[i + 1] += grain; // Green
        data[i + 2] += grain; // Blue
    }

    ctx.putImageData(imageData, 0, 0);
}

// Add vignette effect
function addVignetteEffect(ctx, width, height, intensity) {
    const gradient = ctx.createRadialGradient(
        width / 2, height / 2, 0,
        width / 2, height / 2, Math.sqrt(width * width + height * height) / 2
    );

    gradient.addColorStop(0, `rgba(0, 0, 0, 0)`);
    gradient.addColorStop(0.5, `rgba(0, 0, 0, ${intensity * 0.2})`);
    gradient.addColorStop(1, `rgba(0, 0, 0, ${intensity})`);

    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, width, height);
}

// Play shutter sound
function playShutterSound() {
    // Create a simple click sound using Web Audio API
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);

    oscillator.frequency.value = 1000;
    gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.1);

    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 0.1);
}

// Flip camera
function flipCamera() {
    facingMode = facingMode === 'environment' ? 'user' : 'environment';
    startCamera();
}

// Open gallery
function openGallery() {
    if (capturedPhotos.length === 0) {
        alert('No photos captured yet!');
        return;
    }

    // Show last captured photo
    const lastPhoto = capturedPhotos[capturedPhotos.length - 1];
    window.open(lastPhoto.url, '_blank');
}

// Toggle settings (show camera details)
function toggleSettings() {
    const details = document.getElementById('cameraDetails');
    details.classList.add('active');

    // Update details content
    const content = document.getElementById('detailsContent');
    content.innerHTML = `
        <div class="detail-section">
            <div class="detail-label">Camera Model</div>
            <div class="detail-value">${currentCamera.name} (${currentCamera.year})</div>
        </div>

        <div class="detail-section">
            <div class="detail-label">Category</div>
            <div class="detail-value">${currentCamera.category}</div>
        </div>

        <div class="detail-section">
            <div class="detail-label">Description</div>
            <div class="detail-value">${currentCamera.description}</div>
        </div>

        <div class="detail-section">
            <div class="detail-label">Key Features</div>
            <ul class="feature-list">
                ${currentCamera.features.map(f => `<li>${f}</li>`).join('')}
            </ul>
        </div>

        <div class="detail-section">
            <div class="detail-label">Filter Settings</div>
            <ul class="feature-list">
                <li>Contrast: ${Math.round(currentCamera.filter.contrast * 100)}%</li>
                <li>Saturation: ${Math.round(currentCamera.filter.saturation * 100)}%</li>
                <li>Film Grain: ${Math.round(currentCamera.filter.grain * 100)}%</li>
                <li>Vignette: ${Math.round(currentCamera.filter.vignette * 100)}%</li>
            </ul>
        </div>
    `;

    document.getElementById('detailsTitle').textContent = currentCamera.name;
}

// Close details
function closeDetails() {
    document.getElementById('cameraDetails').classList.remove('active');
}

// Setup event listeners
function setupEventListeners() {
    // Keyboard shortcuts
    document.addEventListener('keydown', (e) => {
        if (e.key === ' ' || e.key === 'Enter') {
            e.preventDefault();
            capturePhoto();
        } else if (e.key === 'ArrowLeft') {
            navigateCamera(-1);
        } else if (e.key === 'ArrowRight') {
            navigateCamera(1);
        }
    });

    // Touch gestures for mobile
    let touchStartX = 0;
    document.addEventListener('touchstart', (e) => {
        touchStartX = e.touches[0].clientX;
    });

    document.addEventListener('touchend', (e) => {
        const touchEndX = e.changedTouches[0].clientX;
        const diff = touchStartX - touchEndX;

        if (Math.abs(diff) > 50) {
            if (diff > 0) {
                navigateCamera(1); // Swipe left - next camera
            } else {
                navigateCamera(-1); // Swipe right - previous camera
            }
        }
    });
}

// Navigate between cameras
function navigateCamera(direction) {
    const currentIndex = cameras.findIndex(c => c.id === currentCamera.id);
    let newIndex = currentIndex + direction;

    if (newIndex < 0) newIndex = cameras.length - 1;
    if (newIndex >= cameras.length) newIndex = 0;

    selectCamera(cameras[newIndex]);

    // Scroll carousel to show selected camera
    const carousel = document.getElementById('cameraCarousel');
    const items = carousel.querySelectorAll('.camera-item');
    items[newIndex].scrollIntoView({ behavior: 'smooth', inline: 'center' });
}

// Handle orientation change
window.addEventListener('orientationchange', () => {
    setTimeout(() => {
        const video = document.getElementById('cameraFeed');
        const canvas = document.getElementById('filterCanvas');
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;
    }, 500);
});

// Request fullscreen on mobile
function requestFullscreen() {
    const elem = document.documentElement;
    if (elem.requestFullscreen) {
        elem.requestFullscreen();
    } else if (elem.webkitRequestFullscreen) {
        elem.webkitRequestFullscreen();
    } else if (elem.msRequestFullscreen) {
        elem.msRequestFullscreen();
    }
}

// Add double-tap to zoom functionality
let lastTap = 0;
document.addEventListener('touchend', (e) => {
    const currentTime = new Date().getTime();
    const tapLength = currentTime - lastTap;
    if (tapLength < 500 && tapLength > 0) {
        // Double tap detected
        const video = document.getElementById('cameraFeed');
        if (video.style.transform === 'scale(2)') {
            video.style.transform = 'scale(1)';
        } else {
            video.style.transform = 'scale(2)';
        }
    }
    lastTap = currentTime;
});

console.log('Vintage Camera App initialized with', cameras.length, 'classic cameras!');
