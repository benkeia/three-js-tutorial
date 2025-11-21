import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { gsap } from "gsap";

// Scène, caméra, rendu
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x000000);
const camera = new THREE.PerspectiveCamera(
  75,
  window.innerWidth / window.innerHeight,
  0.1,
  1000
);

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

// Lumière
// Lumière directionnelle
const directionalLight = new THREE.DirectionalLight(0xffffff, 1.2);
directionalLight.position.set(5, 10, 7);
scene.add(directionalLight);

// Lumière ambiante
const ambientLight = new THREE.AmbientLight(0x404040, 1.5); // lumière douce
scene.add(ambientLight);

// Fond étoilé scintillant
const starCount = 300;
const starGeometry = new THREE.BufferGeometry();
const starPositions = [];
const starColors = [];
const color = new THREE.Color();

for (let i = 0; i < starCount; i++) {
  // Position aléatoire dans l'espace
  starPositions.push(
    (Math.random() - 0.5) * 20,
    (Math.random() - 0.5) * 20,
    (Math.random() - 0.5) * 20
  );
  // Couleur initiale aléatoire entre blanc et gris
  const gray = Math.random() * 0.5 + 0.5;
  color.setRGB(gray, gray, gray);
  starColors.push(color.r, color.g, color.b);
}
starGeometry.setAttribute('position', new THREE.Float32BufferAttribute(starPositions, 3));
starGeometry.setAttribute('color', new THREE.Float32BufferAttribute(starColors, 3));

const starMaterial = new THREE.PointsMaterial({ size: 0.07, vertexColors: true });
const stars = new THREE.Points(starGeometry, starMaterial);
scene.add(stars);

// Animation scintillement
function animateStars() {
  const colors = starGeometry.attributes.color;
  for (let i = 0; i < starCount; i++) {
    // Variation aléatoire de gris
    const gray = 0.5 + Math.random() * 0.5;
    colors.setX(i, gray);
    colors.setY(i, gray);
    colors.setZ(i, gray);
  }
  colors.needsUpdate = true;
}

// Import du modèle
const loader = new GLTFLoader();
loader.load(
  new URL("./planet.glb", import.meta.url).href,
  (gltf) => {
    const planet = gltf.scene;
    planet.scale.set(0.5, 0.5, 0.5); // scale down
    scene.add(planet);

    // Animations
    gsap.to(planet.rotation, {
      duration: 4,
      y: Math.PI * 2,
      repeat: -1,
      ease: "power1.inOut",
    });
    
    // Explosion après 10 secondes
    setTimeout(() => {
      explodePlanet(planet);
    }, 10000);
  },
  undefined,
  (error) => console.error("Erreur chargement GLB", error)
);

// Fonction d'explosion
function explodePlanet(planet) {
  const fragments = [];
  
  // Créer des fragments
  planet.traverse((child) => {
    if (child.isMesh) {
      const geometry = child.geometry.clone();
      const material = child.material.clone();
      
      // Créer plusieurs fragments à partir de la géométrie
      for (let i = 0; i < 20; i++) {
        const fragment = new THREE.Mesh(geometry, material);
        fragment.position.copy(child.getWorldPosition(new THREE.Vector3()));
        fragment.rotation.copy(child.rotation);
        fragment.scale.copy(child.scale).multiplyScalar(0.3);
        
        // Direction aléatoire
        const direction = new THREE.Vector3(
          (Math.random() - 0.5) * 2,
          (Math.random() - 0.5) * 2,
          (Math.random() - 0.5) * 2
        ).normalize();
        
        fragment.userData.velocity = direction.multiplyScalar(Math.random() * 0.05 + 0.02);
        fragment.userData.rotationSpeed = new THREE.Vector3(
          (Math.random() - 0.5) * 0.1,
          (Math.random() - 0.5) * 0.1,
          (Math.random() - 0.5) * 0.1
        );
        
        scene.add(fragment);
        fragments.push(fragment);
        
        // Overlay rouge/orange semi-transparent
        const overlayGeometry = geometry.clone();
        const overlayColor = new THREE.Color();
        // Couleur aléatoire entre rouge et orange
        const hue = Math.random() * 0.08; // 0 = rouge, 0.08 = orange
        overlayColor.setHSL(hue, 1, 0.5);
        
        const overlayMaterial = new THREE.MeshBasicMaterial({
          color: overlayColor,
          transparent: true,
          opacity: Math.random() * 0.4 + 0.3, // entre 0.3 et 0.7
          side: THREE.DoubleSide,
          blending: THREE.AdditiveBlending
        });
        
        const overlay = new THREE.Mesh(overlayGeometry, overlayMaterial);
        overlay.position.copy(fragment.position);
        overlay.rotation.copy(fragment.rotation);
        overlay.scale.copy(fragment.scale).multiplyScalar(1.05); // légèrement plus grand
        
        overlay.userData.velocity = fragment.userData.velocity.clone();
        overlay.userData.rotationSpeed = fragment.userData.rotationSpeed.clone();
        
        scene.add(overlay);
        fragments.push(overlay);
        
        // Fade out pour le fragment
        gsap.to(material, {
          duration: 2,
          opacity: 0,
          onComplete: () => {
            scene.remove(fragment);
          }
        });
        material.transparent = true;
        
        // Fade out pour l'overlay
        gsap.to(overlayMaterial, {
          duration: 2,
          opacity: 0,
          onComplete: () => {
            scene.remove(overlay);
          }
        });
      }
    }
  });
  
  // Retirer la planète originale
  scene.remove(planet);
  
  // Animer les fragments
  function animateFragments() {
    fragments.forEach(fragment => {
      if (fragment.parent) {
        fragment.position.add(fragment.userData.velocity);
        fragment.rotation.x += fragment.userData.rotationSpeed.x;
        fragment.rotation.y += fragment.userData.rotationSpeed.y;
        fragment.rotation.z += fragment.userData.rotationSpeed.z;
      }
    });
  }
  
  // Ajouter l'animation des fragments à la boucle principale
  const originalAnimate = animate;
  window.animateFragments = animateFragments;
}

camera.position.z = 3;

// Render loop
function animate() {
  requestAnimationFrame(animate);
  animateStars();
  if (window.animateFragments) window.animateFragments();
  renderer.render(scene, camera);
}
animate();

