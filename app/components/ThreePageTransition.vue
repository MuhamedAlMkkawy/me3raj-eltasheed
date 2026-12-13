<template>
  <canvas
    ref="canvasRef"
    class="pointer-events-none fixed inset-0 z-[9990] h-full w-full opacity-0"
    aria-hidden="true"
  />
</template>

<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount } from "vue";
import * as THREE from "three";
import gsap from "gsap";

const canvasRef = ref<HTMLCanvasElement | null>(null);
const nuxtApp = useNuxtApp();

let renderer: THREE.WebGLRenderer | null = null;
let scene: THREE.Scene | null = null;
let camera: THREE.PerspectiveCamera | null = null;
let gridGroup: THREE.Group | null = null;
let rafId: number | null = null;
let isAnimating = false;

const renderLoop = () => {
  if (!renderer || !scene || !camera || !gridGroup || !isAnimating) return;
  gridGroup.rotation.y += 0.008;
  gridGroup.rotation.x += 0.003;
  renderer.render(scene, camera);
  rafId = requestAnimationFrame(renderLoop);
};

const startTransition = () => {
  const canvas = canvasRef.value;
  if (!canvas || !renderer) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  isAnimating = true;
  if (!rafId) renderLoop();

  gsap.killTweensOf(canvas);
  gsap.fromTo(
    canvas,
    { opacity: 0 },
    { opacity: 0.45, duration: 0.22, ease: "power2.out" }
  );
};

const endTransition = () => {
  const canvas = canvasRef.value;
  if (!canvas) return;

  gsap.to(canvas, {
    opacity: 0,
    duration: 0.35,
    ease: "power2.inOut",
    onComplete: () => {
      isAnimating = false;
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    },
  });
};

const handleResize = () => {
  if (!renderer || !camera) return;
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
};

onMounted(() => {
  if (!import.meta.client || !canvasRef.value) return;

  scene = new THREE.Scene();
  camera = new THREE.PerspectiveCamera(50, window.innerWidth / window.innerHeight, 0.1, 100);
  camera.position.z = 6;

  renderer = new THREE.WebGLRenderer({
    canvas: canvasRef.value,
    alpha: true,
    antialias: true,
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);

  gridGroup = new THREE.Group();
  const boxGeo = new THREE.BoxGeometry(2.2, 2.2, 2.2);
  const edges = new THREE.EdgesGeometry(boxGeo);
  const lineMat = new THREE.LineBasicMaterial({ color: 0x2aa9e3, transparent: true, opacity: 0.7 });
  const wireframe = new THREE.LineSegments(edges, lineMat);
  gridGroup.add(wireframe);

  const innerGeo = new THREE.BoxGeometry(1.2, 1.2, 1.2);
  const innerEdges = new THREE.EdgesGeometry(innerGeo);
  const innerMat = new THREE.LineBasicMaterial({ color: 0x0f6f9e, transparent: true, opacity: 0.6 });
  gridGroup.add(new THREE.LineSegments(innerEdges, innerMat));

  scene.add(gridGroup);

  window.addEventListener("resize", handleResize);
  nuxtApp.hook("page:start", startTransition);
  nuxtApp.hook("page:finish", endTransition);
});

onBeforeUnmount(() => {
  window.removeEventListener("resize", handleResize);
  if (rafId) cancelAnimationFrame(rafId);
  renderer?.dispose();
  renderer = null;
});
</script>
