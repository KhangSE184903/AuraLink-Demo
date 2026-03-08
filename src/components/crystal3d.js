import * as THREE from 'three';

/**
 * AuraLink 3D Gemstone — Photorealistic Natural Stone
 * Organic shape with environment reflections, real textures, bump mapping
 */

const STONES = [
    {
        name: 'Thạch Anh Tím',
        texture: '/images/texture-amethyst.png',
        baseColor: 0xd8b4fe,
        roughness: 0.12,
        metalness: 0.02,
        transmission: 0.45,
        ior: 1.55,
        thickness: 3.0,
        clearcoat: 1.0,
        sheen: 0.3,
        sheenColor: 0x9333EA,
    },
    {
        name: 'Thạch Anh Hồng',
        texture: '/images/texture-rose-quartz.png',
        baseColor: 0xfbb4c4,
        roughness: 0.18,
        metalness: 0.01,
        transmission: 0.4,
        ior: 1.54,
        thickness: 2.5,
        clearcoat: 0.9,
        sheen: 0.4,
        sheenColor: 0xF472B6,
    },
    {
        name: 'Đá Mắt Hổ',
        texture: '/images/texture-tiger-eye.png',
        baseColor: 0xd4a040,
        roughness: 0.22,
        metalness: 0.3,
        transmission: 0.0,
        ior: 1.54,
        thickness: 0,
        clearcoat: 0.95,
        sheen: 0.6,
        sheenColor: 0xB8860B,
    },
    {
        name: 'Mã Não Đen',
        texture: '/images/texture-black-agate.png',
        baseColor: 0x888888,
        roughness: 0.06,
        metalness: 0.15,
        transmission: 0.0,
        ior: 1.54,
        thickness: 0,
        clearcoat: 1.0,
        sheen: 0.1,
        sheenColor: 0x333333,
    },
];

// Simple 3D noise for organic shape
function noise3D(x, y, z) {
    const n = Math.sin(x * 1.27 + y * 3.43) * 0.5 +
        Math.sin(y * 2.17 + z * 1.79) * 0.3 +
        Math.sin(z * 3.11 + x * 0.97) * 0.2;
    return n;
}

/**
 * Create a natural rough stone geometry by deforming a sphere with noise
 */
function createStoneGeometry(radius, detail) {
    // Start with a high-detail icosahedron (smooth sphere-like)
    const geo = new THREE.IcosahedronGeometry(radius, detail);
    const pos = geo.attributes.position;
    const normal = geo.attributes.normal;

    for (let i = 0; i < pos.count; i++) {
        let x = pos.getX(i);
        let y = pos.getY(i);
        let z = pos.getZ(i);

        // Normalize to get direction
        const len = Math.sqrt(x * x + y * y + z * z);
        const nx = x / len;
        const ny = y / len;
        const nz = z / len;

        // Multi-octave noise for organic bumps
        const scale1 = 2.5;
        const scale2 = 5.0;
        const scale3 = 9.0;

        const n1 = noise3D(nx * scale1, ny * scale1, nz * scale1) * 0.12;
        const n2 = noise3D(nx * scale2 + 5.0, ny * scale2 + 3.0, nz * scale2 + 7.0) * 0.05;
        const n3 = noise3D(nx * scale3 + 11.0, ny * scale3 + 13.0, nz * scale3 + 17.0) * 0.02;

        const displacement = 1.0 + n1 + n2 + n3;

        // Slightly flatten top and bottom for more natural stone feel
        const flattenY = 1.0 - Math.abs(ny) * 0.15;

        pos.setX(i, nx * radius * displacement * flattenY);
        pos.setY(i, ny * radius * displacement * 0.85);
        pos.setZ(i, nz * radius * displacement * flattenY);
    }

    geo.computeVertexNormals();

    // Generate proper spherical UVs
    const uvAttribute = geo.attributes.uv;
    for (let i = 0; i < pos.count; i++) {
        const x = pos.getX(i);
        const y = pos.getY(i);
        const z = pos.getZ(i);
        const u = 0.5 + Math.atan2(z, x) / (2 * Math.PI);
        const v = 0.5 + Math.asin(Math.max(-1, Math.min(1, y / Math.sqrt(x * x + y * y + z * z)))) / Math.PI;
        uvAttribute.setXY(i, u, v);
    }

    return geo;
}

/**
 * Create a procedural environment cubemap for realistic reflections
 */
function createEnvironmentMap(renderer) {
    const size = 128;
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    pmremGenerator.compileEquirectangularShader();

    // Create a scene with gradient lighting to simulate studio environment
    const envScene = new THREE.Scene();

    // Top: warm golden light
    const topLight = new THREE.Mesh(
        new THREE.PlaneGeometry(20, 20),
        new THREE.MeshBasicMaterial({ color: 0xFFF4E0, side: THREE.DoubleSide })
    );
    topLight.position.set(0, 8, 0);
    topLight.rotation.x = Math.PI / 2;
    envScene.add(topLight);

    // Bottom: dark purple
    const bottomLight = new THREE.Mesh(
        new THREE.PlaneGeometry(20, 20),
        new THREE.MeshBasicMaterial({ color: 0x1a0a2e, side: THREE.DoubleSide })
    );
    bottomLight.position.set(0, -8, 0);
    bottomLight.rotation.x = -Math.PI / 2;
    envScene.add(bottomLight);

    // Front: warm highlight
    const frontLight = new THREE.Mesh(
        new THREE.PlaneGeometry(10, 10),
        new THREE.MeshBasicMaterial({ color: 0xFFE8CC, side: THREE.DoubleSide })
    );
    frontLight.position.set(0, 2, 8);
    envScene.add(frontLight);

    // Right: purple accent
    const sideLight = new THREE.Mesh(
        new THREE.PlaneGeometry(10, 10),
        new THREE.MeshBasicMaterial({ color: 0x6B21A8, side: THREE.DoubleSide })
    );
    sideLight.position.set(8, 0, 0);
    sideLight.rotation.y = -Math.PI / 2;
    envScene.add(sideLight);

    // Left: gold accent
    const sideLight2 = new THREE.Mesh(
        new THREE.PlaneGeometry(10, 10),
        new THREE.MeshBasicMaterial({ color: 0xD4AF37, side: THREE.DoubleSide })
    );
    sideLight2.position.set(-8, 0, 0);
    sideLight2.rotation.y = Math.PI / 2;
    envScene.add(sideLight2);

    // Generate cubemap from scene
    const cubeRenderTarget = new THREE.WebGLCubeRenderTarget(size);
    const cubeCamera = new THREE.CubeCamera(0.1, 100, cubeRenderTarget);
    cubeCamera.update(renderer, envScene);

    const envMap = pmremGenerator.fromCubemap(cubeRenderTarget.texture).texture;
    pmremGenerator.dispose();
    cubeRenderTarget.dispose();

    return envMap;
}

export function initCrystal3D(containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;

    const width = container.clientWidth;
    const height = container.clientHeight || 420;

    // Scene
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.set(0, 0.3, 3.8);
    camera.lookAt(0, -0.1, 0);

    // Renderer with better quality
    const renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.4;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    container.appendChild(renderer.domElement);
    renderer.domElement.style.cursor = 'grab';

    // Create environment map for reflections
    const envMap = createEnvironmentMap(renderer);
    scene.environment = envMap;

    // Studio-style lighting
    const ambientLight = new THREE.AmbientLight(0x808090, 0.6);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xFFF4E0, 2.5);
    keyLight.position.set(3, 4, 5);
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0xD4AF37, 0.8);
    fillLight.position.set(-4, 1, -2);
    scene.add(fillLight);

    const backLight = new THREE.DirectionalLight(0xA855F7, 1.2);
    backLight.position.set(-2, 3, -4);
    scene.add(backLight);

    const bottomLight = new THREE.PointLight(0x6B21A8, 0.8, 8);
    bottomLight.position.set(0, -2, 2);
    scene.add(bottomLight);

    // Rotating highlight spot
    const spotLight = new THREE.SpotLight(0xFFFFFF, 2.0, 10, Math.PI / 5, 0.6, 1);
    spotLight.position.set(2, 4, 3);
    spotLight.target.position.set(0, 0, 0);
    scene.add(spotLight);
    scene.add(spotLight.target);

    // Stone group
    const stoneGroup = new THREE.Group();
    scene.add(stoneGroup);

    // Texture loader
    const textureLoader = new THREE.TextureLoader();
    const loadedTextures = {};

    // Current stone
    let currentStone = 0;

    // Create the main stone material
    const stoneMat = new THREE.MeshPhysicalMaterial({
        color: STONES[0].baseColor,
        metalness: STONES[0].metalness,
        roughness: STONES[0].roughness,
        transmission: STONES[0].transmission,
        ior: STONES[0].ior,
        thickness: STONES[0].thickness,
        clearcoat: STONES[0].clearcoat,
        clearcoatRoughness: 0.03,
        sheen: STONES[0].sheen,
        sheenColor: new THREE.Color(STONES[0].sheenColor),
        sheenRoughness: 0.3,
        transparent: true,
        opacity: 0.97,
        side: THREE.FrontSide,
        envMap: envMap,
        envMapIntensity: 1.8,
    });

    // Load all textures
    STONES.forEach((stone, idx) => {
        textureLoader.load(stone.texture, (tex) => {
            tex.wrapS = THREE.RepeatWrapping;
            tex.wrapT = THREE.RepeatWrapping;
            tex.repeat.set(2, 1);
            tex.colorSpace = THREE.SRGBColorSpace;
            tex.anisotropy = renderer.capabilities.getMaxAnisotropy();
            loadedTextures[stone.name] = tex;

            if (idx === currentStone) {
                stoneMat.map = tex;
                stoneMat.needsUpdate = true;
            }
        });
    });

    // Create main stone (organic shape)
    const stoneGeo = createStoneGeometry(1.1, 4);
    const stoneMesh = new THREE.Mesh(stoneGeo, stoneMat);
    stoneGroup.add(stoneMesh);



    // Sparkle particles
    const sparkleCount = 35;
    const sparkleGeo = new THREE.BufferGeometry();
    const sparklePositions = new Float32Array(sparkleCount * 3);
    for (let i = 0; i < sparkleCount; i++) {
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.acos(Math.random() * 2 - 1);
        const r = 1.4 + Math.random() * 0.8;
        sparklePositions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
        sparklePositions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
        sparklePositions[i * 3 + 2] = r * Math.cos(phi);
    }
    sparkleGeo.setAttribute('position', new THREE.BufferAttribute(sparklePositions, 3));
    const sparkleMat = new THREE.PointsMaterial({
        color: 0xFFE8CC,
        size: 0.025,
        transparent: true,
        opacity: 0.5,
        blending: THREE.AdditiveBlending,
        sizeAttenuation: true,
    });
    const sparkles = new THREE.Points(sparkleGeo, sparkleMat);
    stoneGroup.add(sparkles);

    // Stone name + hint labels
    const nameEl = document.createElement('div');
    nameEl.style.cssText = `
    position: absolute; top: 10px; left: 50%; transform: translateX(-50%);
    font-size: 0.7rem; font-weight: 600; letter-spacing: 2.5px;
    color: rgba(212,175,55,0.8); text-transform: uppercase;
    pointer-events: none; white-space: nowrap; z-index: 5;
    font-family: var(--font-body, 'Inter', sans-serif);
    text-shadow: 0 0 12px rgba(212,175,55,0.3);
  `;
    nameEl.textContent = STONES[0].name;
    container.style.position = 'relative';
    container.appendChild(nameEl);

    const hintEl = document.createElement('div');
    hintEl.style.cssText = `
    position: absolute; bottom: 6px; left: 50%; transform: translateX(-50%);
    font-size: 0.6rem; color: rgba(255,255,255,0.3);
    pointer-events: none; white-space: nowrap; z-index: 5;
    font-family: var(--font-body, 'Inter', sans-serif);
  `;
    hintEl.textContent = '✦ Kéo để xoay · Double-click đổi đá ✦';
    container.appendChild(hintEl);

    // Apply stone properties
    function applyStone(index) {
        const stone = STONES[index];
        const tex = loadedTextures[stone.name];

        // Smoothly update material
        stoneMat.color.setHex(stone.baseColor);
        stoneMat.roughness = stone.roughness;
        stoneMat.metalness = stone.metalness;
        stoneMat.transmission = stone.transmission;
        stoneMat.ior = stone.ior;
        stoneMat.thickness = stone.thickness;
        stoneMat.clearcoat = stone.clearcoat;
        stoneMat.sheen = stone.sheen;
        stoneMat.sheenColor.setHex(stone.sheenColor);

        if (tex) {
            stoneMat.map = tex;
        }
        stoneMat.needsUpdate = true;

        // Animate name transition
        nameEl.style.opacity = '0';
        setTimeout(() => {
            nameEl.textContent = stone.name;
            nameEl.style.transition = 'opacity 0.5s';
            nameEl.style.opacity = '1';
        }, 300);
    }

    // Auto cycle every 6s
    let cycleInterval = setInterval(() => {
        currentStone = (currentStone + 1) % STONES.length;
        applyStone(currentStone);
    }, 6000);

    // Mouse interaction
    let isDragging = false;
    let prevMouse = { x: 0, y: 0 };
    let rotVel = { x: 0, y: 0 };

    renderer.domElement.addEventListener('mousedown', (e) => {
        isDragging = true;
        prevMouse = { x: e.clientX, y: e.clientY };
        renderer.domElement.style.cursor = 'grabbing';
    });

    renderer.domElement.addEventListener('mousemove', (e) => {
        if (!isDragging) return;
        rotVel.x = (e.clientY - prevMouse.y) * 0.006;
        rotVel.y = (e.clientX - prevMouse.x) * 0.006;
        prevMouse = { x: e.clientX, y: e.clientY };
    });

    const stopDrag = () => {
        isDragging = false;
        renderer.domElement.style.cursor = 'grab';
    };
    renderer.domElement.addEventListener('mouseup', stopDrag);
    renderer.domElement.addEventListener('mouseleave', stopDrag);

    renderer.domElement.addEventListener('dblclick', () => {
        currentStone = (currentStone + 1) % STONES.length;
        applyStone(currentStone);
        clearInterval(cycleInterval);
        cycleInterval = setInterval(() => {
            currentStone = (currentStone + 1) % STONES.length;
            applyStone(currentStone);
        }, 6000);
    });

    // Touch
    renderer.domElement.addEventListener('touchstart', (e) => {
        isDragging = true;
        prevMouse = { x: e.touches[0].clientX, y: e.touches[0].clientY };
    }, { passive: true });

    renderer.domElement.addEventListener('touchmove', (e) => {
        if (!isDragging) return;
        rotVel.x = (e.touches[0].clientY - prevMouse.y) * 0.006;
        rotVel.y = (e.touches[0].clientX - prevMouse.x) * 0.006;
        prevMouse = { x: e.touches[0].clientX, y: e.touches[0].clientY };
    }, { passive: true });

    renderer.domElement.addEventListener('touchend', () => { isDragging = false; });

    // Animation loop
    const clock = new THREE.Clock();
    let animId;

    function animate() {
        animId = requestAnimationFrame(animate);
        const t = clock.getElapsedTime();

        // Slow auto-rotation
        if (!isDragging) {
            stoneGroup.rotation.y += 0.003;
            // Gentle float
            stoneGroup.position.y = Math.sin(t * 0.5) * 0.04;
        }

        stoneGroup.rotation.x += rotVel.x;
        stoneGroup.rotation.y += rotVel.y;
        rotVel.x *= 0.94;
        rotVel.y *= 0.94;

        // Moving spot highlight for realistic light play
        spotLight.position.x = Math.sin(t * 0.3) * 3;
        spotLight.position.z = Math.cos(t * 0.3) * 3 + 2;

        // Subtle sparkle
        sparkles.rotation.y = t * 0.08;
        sparkleMat.opacity = 0.3 + Math.sin(t * 1.8) * 0.15;



        renderer.render(scene, camera);
    }

    animate();

    // Responsive
    const ro = new ResizeObserver((entries) => {
        const { width: w, height: h } = entries[0].contentRect;
        if (w > 0 && h > 0) {
            camera.aspect = w / h;
            camera.updateProjectionMatrix();
            renderer.setSize(w, h);
        }
    });
    ro.observe(container);

    return () => {
        cancelAnimationFrame(animId);
        clearInterval(cycleInterval);
        ro.disconnect();
        renderer.dispose();
        envMap.dispose();
        if (renderer.domElement.parentElement) container.removeChild(renderer.domElement);
        if (nameEl.parentElement) container.removeChild(nameEl);
        if (hintEl.parentElement) container.removeChild(hintEl);
    };
}
