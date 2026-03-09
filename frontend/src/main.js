import './style.css';
import * as THREE from 'three';

const scene = new THREE.Scene();

// PerspectiveCamera takes in (field of view (degrees), aspect ratio, near clipping pane, far clipping pane)
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);

const renderer = new THREE.WebGLRenderer({
  canvas: document.querySelector('#bg'),
});

renderer.setPixelRatio( window.devicePixelRatio );
renderer.setSize( window.innerWidth, window.innerHeight);
camera.position.setZ(30);

renderer.render(scene, camera);