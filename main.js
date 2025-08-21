import * as THREE from 'three';
import { FBXLoader } from 'three/examples/jsm/loaders/FBXLoader.js';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x202020);

const camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 100);
camera.position.set(0, 1.5, 3);

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

const controls = new OrbitControls(camera, renderer.domElement);
controls.target.set(0, 1, 0);
controls.update();

const light = new THREE.HemisphereLight(0xffffff, 0x444444, 1.2);
scene.add(light);

const loader = new FBXLoader();
const models = {};
const mixers = {};
let currentModel = null;
let currentMixer = null;

function loadModel(name, path) {
  loader.load(path, (fbx) => {
    fbx.name = name;
    fbx.scale.set(1, 1, 1);
    models[name] = fbx;

    const mixer = new THREE.AnimationMixer(fbx);
    mixers[name] = mixer;

    if (fbx.animations.length > 0) {
      const action = mixer.clipAction(fbx.animations[0]);
      action.play();
    }

    if (!currentModel) showModel(name);
  });
}

function showModel(name) {
  if (currentModel) scene.remove(currentModel);
  currentModel = models[name];
  currentMixer = mixers[name];
  if (currentModel) scene.add(currentModel);
}

loadModel('idle', 'models/idle.fbx');
loadModel('unga', 'models/unga.fbx');
loadModel('rumba', 'models/rumba.fbx');

// 🎯 NUEVO: Escuchar clics en botones
document.getElementById('btn-modelo1').addEventListener('click', () => {
  showModel('idle');
});

document.getElementById('btn-modelo2').addEventListener('click', () => {
  showModel('unga');
});

document.getElementById('btn-modelo3').addEventListener('click', () => {
  showModel('rumba');
});

const clock = new THREE.Clock();

function animate() {
  requestAnimationFrame(animate);
  const delta = clock.getDelta();
  if (currentMixer) currentMixer.update(delta);
  renderer.render(scene, camera);
}
animate();
