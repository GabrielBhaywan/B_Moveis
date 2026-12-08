import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

const stage = document.querySelector('#bmoveis-3d-stage');
if (!stage) throw new Error('3D stage not found');

const canvas = stage.querySelector('canvas');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

try {
  const renderer = new THREE.WebGLRenderer({
    canvas,
    alpha: true,
    antialias: true,
    powerPreference: 'low-power',
  });

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.1;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 50);
  camera.position.set(4.2, 3.1, 5.7);
  camera.lookAt(0, 1.38, 0);

  scene.add(new THREE.HemisphereLight(0xfff5ee, 0x6b5260, 2.1));

  const keyLight = new THREE.DirectionalLight(0xfff4eb, 3.1);
  keyLight.position.set(-3.5, 6, 4);
  keyLight.castShadow = true;
  keyLight.shadow.mapSize.set(1024, 1024);
  keyLight.shadow.camera.left = -4;
  keyLight.shadow.camera.right = 4;
  keyLight.shadow.camera.top = 5;
  keyLight.shadow.camera.bottom = -4;
  keyLight.shadow.camera.near = 0.5;
  keyLight.shadow.camera.far = 16;
  keyLight.shadow.camera.updateProjectionMatrix();
  keyLight.shadow.bias = -0.00025;
  keyLight.shadow.radius = 3;
  scene.add(keyLight);

  const rimLight = new THREE.DirectionalLight(0xffb4a6, 2.3);
  rimLight.position.set(3.5, 4, -3);
  scene.add(rimLight);

  const chair = new THREE.Group();
  scene.add(chair);

  const fabricCanvas = document.createElement('canvas');
  fabricCanvas.width = 128;
  fabricCanvas.height = 128;
  const fabricContext = fabricCanvas.getContext('2d');
  const fabricPixels = fabricContext.createImageData(128, 128);

  for (let y = 0; y < 128; y += 1) {
    for (let x = 0; x < 128; x += 1) {
      const index = (y * 128 + x) * 4;
      const horizontalThread = (y % 6 < 3 ? 5 : -5);
      const verticalThread = (x % 6 < 3 ? 4 : -4);
      const grain = ((x * 13 + y * 7) % 5) - 2;
      const shade = 128 + horizontalThread + verticalThread + grain;
      fabricPixels.data[index] = shade;
      fabricPixels.data[index + 1] = shade;
      fabricPixels.data[index + 2] = shade;
      fabricPixels.data[index + 3] = 255;
    }
  }

  fabricContext.putImageData(fabricPixels, 0, 0);
  const fabricTexture = new THREE.CanvasTexture(fabricCanvas);
  fabricTexture.wrapS = THREE.RepeatWrapping;
  fabricTexture.wrapT = THREE.RepeatWrapping;
  fabricTexture.repeat.set(7, 7);
  fabricTexture.anisotropy = renderer.capabilities.getMaxAnisotropy();
  fabricTexture.needsUpdate = true;

  const upholstery = new THREE.MeshPhysicalMaterial({
    color: 0x93475a,
    roughness: 0.92,
    bumpMap: fabricTexture,
    bumpScale: 0.035,
    clearcoat: 0.08,
    clearcoatRoughness: 0.9,
  });
  const seatMaterial = new THREE.MeshPhysicalMaterial({
    color: 0xa55265,
    roughness: 0.94,
    bumpMap: fabricTexture,
    bumpScale: 0.035,
  });
  const frameMaterial = new THREE.MeshStandardMaterial({
    color: 0x242326,
    roughness: 0.42,
    metalness: 0.62,
  });

  const seatBase = new THREE.Mesh(
    new RoundedBoxGeometry(2.25, 0.26, 1.6, 5, 0.12),
    frameMaterial,
  );
  seatBase.position.set(0, 1.02, 0.03);
  seatBase.castShadow = true;
  seatBase.receiveShadow = true;
  chair.add(seatBase);

  const cushion = new THREE.Mesh(
    new RoundedBoxGeometry(2.28, 0.48, 1.62, 8, 0.22),
    seatMaterial,
  );
  cushion.position.set(0, 1.36, 0.03);
  cushion.castShadow = true;
  cushion.receiveShadow = true;
  chair.add(cushion);

  const shellPath = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.98, 1.48, 0.67),
    new THREE.Vector3(-1.08, 1.68, 0.38),
    new THREE.Vector3(-1.08, 1.98, -0.14),
    new THREE.Vector3(-0.99, 2.34, -0.56),
    new THREE.Vector3(-0.67, 2.62, -0.78),
    new THREE.Vector3(0, 2.72, -0.82),
    new THREE.Vector3(0.67, 2.62, -0.78),
    new THREE.Vector3(0.99, 2.34, -0.56),
    new THREE.Vector3(1.08, 1.98, -0.14),
    new THREE.Vector3(1.08, 1.68, 0.38),
    new THREE.Vector3(0.98, 1.48, 0.67),
  ]);

  const shell = new THREE.Mesh(
    new THREE.TubeGeometry(shellPath, 112, 0.34, 20, false),
    upholstery,
  );
  shell.castShadow = true;
  shell.receiveShadow = true;
  chair.add(shell);

  const backCushion = new THREE.Mesh(
    new RoundedBoxGeometry(1.62, 0.94, 0.42, 8, 0.2),
    seatMaterial,
  );
  backCushion.position.set(0, 2.14, -0.69);
  backCushion.rotation.x = -0.12;
  backCushion.castShadow = true;
  backCushion.receiveShadow = true;
  chair.add(backCushion);

  const legPositions = [
    [-0.76, -0.49],
    [0.76, -0.49],
    [-0.76, 0.55],
    [0.76, 0.55],
  ];

  for (const [x, z] of legPositions) {
    const leg = new THREE.Mesh(
      new THREE.CylinderGeometry(0.045, 0.065, 0.94, 16),
      frameMaterial,
    );
    leg.position.set(x, 0.53, z);
    leg.rotation.z = x < 0 ? -0.07 : 0.07;
    leg.castShadow = true;
    chair.add(leg);
  }

  const ground = new THREE.Mesh(
    new THREE.PlaneGeometry(24, 24),
    new THREE.ShadowMaterial({
      color: 0x47363a,
      opacity: 0.2,
    }),
  );
  ground.rotation.x = -Math.PI / 2;
  ground.position.y = 0.025;
  ground.receiveShadow = true;
  scene.add(ground);

  chair.rotation.y = -0.35;

  const resize = () => {
    const bounds = stage.getBoundingClientRect();
    if (!bounds.width || !bounds.height) return;
    renderer.setSize(bounds.width, bounds.height, false);
    camera.aspect = bounds.width / bounds.height;
    camera.updateProjectionMatrix();
  };

  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(stage);
  resize();

  let targetRotation = chair.rotation.y;
  let dragging = false;
  let previousPointerX = 0;

  canvas.addEventListener('pointerdown', (event) => {
    dragging = true;
    previousPointerX = event.clientX;
    canvas.setPointerCapture(event.pointerId);
    canvas.classList.add('is-dragging');
  });

  canvas.addEventListener('pointermove', (event) => {
    if (!dragging) return;
    targetRotation += (event.clientX - previousPointerX) * 0.008;
    previousPointerX = event.clientX;
  });

  const stopDragging = () => {
    dragging = false;
    canvas.classList.remove('is-dragging');
  };

  canvas.addEventListener('keydown', (event) => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    targetRotation += event.key === 'ArrowLeft' ? -0.2 : 0.2;
  });

  canvas.addEventListener('pointerup', stopDragging);
  canvas.addEventListener('pointercancel', stopDragging);
  canvas.addEventListener('lostpointercapture', stopDragging);

  stage.classList.add('is-ready');

  const render = () => {
    if (!dragging && !reducedMotion) targetRotation += 0.0016;
    chair.rotation.y += (targetRotation - chair.rotation.y) * 0.045;
    renderer.render(scene, camera);
    window.requestAnimationFrame(render);
  };

  render();
} catch (error) {
  stage.classList.remove('is-ready');
  console.error('Unable to start the 3D chair scene:', error);
}
