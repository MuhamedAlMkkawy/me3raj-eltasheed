<template>
  <div ref="host" class="relative h-full w-full">
    <!-- shown only if WebGL or three.js fails to load -->
    <img v-if="failed" :src="fallback" alt="" class="absolute inset-0 h-full w-full object-cover opacity-40" />
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount } from "vue";
import { gsap } from "gsap";

defineProps<{ fallback: string }>();

const host = ref<HTMLElement | null>(null);
const failed = ref(false);
let dispose: (() => void) | undefined;
let unmounted = false;

onMounted(async () => {
  try {
    const THREE = await import("three"); // client only, separate chunk
    const el = host.value;
    if (unmounted || !el) return;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.domElement.style.cssText = "position:absolute;inset:0;width:100%;height:100%";
    renderer.domElement.setAttribute("aria-hidden", "true");
    el.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.Fog(0x14202a, 26, 46);
    const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100);
    camera.position.set(14, 8, 18);
    camera.lookAt(0, 4.8, 0);

    // lighting
    scene.add(new THREE.HemisphereLight(0xcfeeff, 0x0b1218, 1.3));
    const sun = new THREE.DirectionalLight(0xfff2dd, 2.4);
    sun.position.set(6, 16, 12);
    sun.castShadow = true;
    sun.shadow.mapSize.set(2048, 2048);
    Object.assign(sun.shadow.camera, { left: -12, right: 12, top: 14, bottom: -6 });
    scene.add(sun);
    const rim = new THREE.DirectionalLight(0x2aa9e3, 2);
    rim.position.set(-12, 6, -6);
    scene.add(rim);

    const std = (color: number, roughness = 0.8, metalness = 0, emissive = 0) =>
      new THREE.MeshStandardMaterial({ color, roughness, metalness, emissive });
    const concrete = std(0xdbe5ea);
    const glass = std(0x1d6e99, 0.18, 0.55, 0x07202f);
    const lit = std(0xffdca0, 0.5, 0, 0x9a6a25);
    const frame = std(0x9fc3d6, 0.4, 0.5);
    const steel = std(0x2aa9e3, 0.45, 0.4);

    const cube = new THREE.BoxGeometry(1, 1, 1);
    const box = (
      parent: InstanceType<typeof THREE.Object3D>,
      w: number, h: number, d: number,
      x: number, y: number, z: number,
      mat: InstanceType<typeof THREE.Material>,
    ) => {
      const m = new THREE.Mesh(cube, mat);
      m.scale.set(w, h, d);
      m.position.set(x, y, z);
      m.castShadow = m.receiveShadow = true;
      parent.add(m);
      return m;
    };

    const model = new THREE.Group();
    scene.add(model);
    const floors: { group: InstanceType<typeof THREE.Group>; order: number }[] = [];
    const H = 0.66;

    // a tower is a stack of floors; the top "bare" floors are still under construction
    const tower = (x: number, z: number, w: number, d: number, count: number, bare: number) => {
      for (let i = 0; i < count; i++) {
        const g = new THREE.Group();
        const y = i * H;
        if (i < count - bare) {
          box(g, w - 0.2, H - 0.1, d - 0.2, x, y + (H - 0.1) / 2, z, glass);
          for (let m = 0; m <= 5; m++) {
            box(g, 0.05, H, 0.05, x - w / 2 + 0.1 + ((w - 0.2) / 5) * m, y + H / 2, z + d / 2 - 0.08, frame);
          }
          for (let m = 0; m <= 4; m++) {
            box(g, 0.05, H, 0.05, x + w / 2 - 0.08, y + H / 2, z - d / 2 + 0.1 + ((d - 0.2) / 4) * m, frame);
          }
          // a few lit windows (fixed pattern, so it looks the same every visit)
          for (let m = 0; m < 5; m++) {
            if ((i * 7 + m * 3 + Math.round(w)) % 8 === 0) {
              const step = (w - 0.2) / 5;
              box(g, step - 0.08, H - 0.2, 0.02, x - w / 2 + 0.1 + step * (m + 0.5), y + H / 2 - 0.05, z + d / 2 - 0.09, lit);
            }
          }
        } else {
          for (const cx of [-w / 2 + 0.2, 0, w / 2 - 0.2]) {
            for (const cz of [-d / 2 + 0.2, d / 2 - 0.2]) {
              box(g, 0.13, H, 0.13, x + cx, y + H / 2, z + cz, concrete);
            }
          }
        }
        box(g, w, 0.1, d, x, y + H - 0.05, z, concrete);
        model.add(g);
        floors.push({ group: g, order: i });
      }
    };

    tower(0, 0, 3.8, 3, 14, 3);
    tower(3.6, 1.2, 2.6, 2.4, 7, 0);
    tower(-3.2, 1.6, 2, 2, 4, 1);

    // tower crane
    box(model, 0.22, 11.2, 0.22, -2.7, 5.6, -1.6, steel);
    const arm = new THREE.Group();
    arm.position.set(-2.7, 11.2, -1.6);
    box(arm, 7, 0.18, 0.18, 2.4, 0, 0, steel);
    box(arm, 0.8, 0.5, 0.5, -1, -0.2, 0, concrete);
    box(arm, 0.03, 1.4, 0.03, 5, -0.7, 0, frame);
    box(arm, 0.9, 0.3, 0.6, 5, -1.5, 0, steel);
    model.add(arm);

    // ground: soft shadows over a blueprint grid
    const ground = new THREE.Mesh(new THREE.PlaneGeometry(60, 60), new THREE.ShadowMaterial({ opacity: 0.45 }));
    ground.rotation.x = -Math.PI / 2;
    ground.receiveShadow = true;
    scene.add(ground);
    const grid = new THREE.GridHelper(48, 48, 0x2aa9e3, 0x2aa9e3);
    const gridMat = grid.material as InstanceType<typeof THREE.LineBasicMaterial>;
    gridMat.transparent = true;
    gridMat.opacity = 0.16;
    scene.add(grid);

    const resize = () => {
      const { clientWidth: w, clientHeight: h } = el;
      if (!w || !h) return;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      // on wide screens move the building left, away from the Arabic text
      if (window.innerWidth >= 1024) camera.setViewOffset(w, h, w * 0.22, 0, w, h);
      else camera.clearViewOffset();
      camera.updateProjectionMatrix();
      renderer.render(scene, camera);
    };
    const resizer = new ResizeObserver(resize);
    resizer.observe(el);

    const tweens: gsap.core.Tween[] = [];
    let visibility: IntersectionObserver | undefined;
    let pointerX = 0;
    const onPointer = (e: PointerEvent) => {
      pointerX = e.clientX / window.innerWidth - 0.5;
    };

    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      floors.forEach(({ group, order }) => {
        group.visible = false;
        tweens.push(
          gsap.from(group.position, {
            y: 2.5,
            duration: 0.6,
            delay: 0.2 + order * 0.13,
            ease: "power3.out",
            onStart: () => {
              group.visible = true;
            },
          }),
        );
      });
      tweens.push(
        gsap.fromTo(arm.rotation, { y: -0.35 }, { y: 0.45, duration: 8, repeat: -1, yoyo: true, ease: "sine.inOut" }),
      );
      window.addEventListener("pointermove", onPointer, { passive: true });

      const render = (time: number) => {
        const target = Math.sin(time * 0.0002) * 0.1 + pointerX * 0.25;
        model.rotation.y += (target - model.rotation.y) * 0.04;
        renderer.render(scene, camera);
      };
      // stop drawing while off screen
      visibility = new IntersectionObserver(([entry]) => {
        renderer.setAnimationLoop(entry.isIntersecting ? render : null);
      });
      visibility.observe(el);
    }

    dispose = () => {
      renderer.setAnimationLoop(null);
      resizer.disconnect();
      visibility?.disconnect();
      window.removeEventListener("pointermove", onPointer);
      tweens.forEach((t) => t.kill());
      scene.traverse((o: any) => {
        o.geometry?.dispose();
        o.material?.dispose?.();
      });
      sun.shadow.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  } catch (error) {
    console.error("3D scene failed to load:", error);
    failed.value = true;
  }
});

onBeforeUnmount(() => {
  unmounted = true;
  dispose?.();
});
</script>