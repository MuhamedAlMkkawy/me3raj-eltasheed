<template>
  <div class="landmark-widget" aria-hidden="true">
    <div class="landmark-glow"></div>
    <div class="landmark-grid"></div>
    <canvas ref="canvasRef" class="landmark-canvas"></canvas>
    <div class="landmark-caption">
      <span class="caption-line"></span>
      <span>{{ currentLandmark.name }}</span>
      <small>{{ currentLandmark.city }}</small>
    </div>
  </div>
</template>

<script setup lang="ts">
import * as THREE from "three";
import { gsap } from "gsap";

type BuildingType = "kingdom" | "faisaliah" | "abraj" | "pif" | "jeddah";
type Stage = THREE.Group & { userData: { targetY: number } };

const route = useRoute();
const canvasRef = ref<HTMLCanvasElement | null>(null);

const RIYADH = "الرياض · المملكة العربية السعودية";
const landmarks: Record<BuildingType, { name: string; city: string }> = {
  jeddah: { name: "برج جدة", city: "جدة · المملكة العربية السعودية" },
  kingdom: { name: "برج المملكة", city: RIYADH },
  faisaliah: { name: "برج الفيصلية", city: RIYADH },
  abraj: { name: "أبراج البيت", city: "مكة المكرمة · المملكة العربية السعودية" },
  pif: { name: "برج صندوق الاستثمارات", city: RIYADH },
};

const buildingType = ref<BuildingType>("kingdom");
const currentLandmark = computed(() => landmarks[buildingType.value]);

const getBuildingType = (path: string): BuildingType => {
  if (path.includes("/about")) return "jeddah";
  if (path.includes("/services")) return "faisaliah";
  if (path.includes("/projects")) return "pif";
  if (path.includes("/contact")) return "abraj";
  return "kingdom";
};

/* CONFIGURATION */
const BLUE = 0x2aa9e3;
const GOLD = 0xc8a45d;
const START = 0.08; // amount already built at the top of the page
const FINISH_AT = 0.9; // tower is complete at 90% of the scroll
const MAX_PIXEL_RATIO = 1.5;

const ROTATION_SPEED = 0.35; // radians per second (one turn every 18s)

/* STATE */
let renderer: THREE.WebGLRenderer | null = null;
let scene: THREE.Scene | null = null;
let camera: THREE.PerspectiveCamera | null = null;
let buildingGroup: THREE.Group | null = null;
let particleSystem: THREE.Points | null = null;
let buildingParts: Stage[] = [];
let assemblyTimeline: gsap.core.Timeline | null = null;
let resizeObserver: ResizeObserver | null = null;
let contentObserver: ResizeObserver | null = null;
let visibilityObserver: IntersectionObserver | null = null;
let motionQuery: MediaQueryList | null = null;
let scroller: HTMLElement | null = null;
let animationFrame = 0;
let lastFrame = 0;
let isVisible = true;
let isDisposed = false;

/* MATERIALS (shared between towers) */
const material = (
  color: number,
  metalness: number,
  roughness: number,
  extra: THREE.MeshStandardMaterialParameters = {},
) => new THREE.MeshStandardMaterial({ color, metalness, roughness, ...extra });

const glow = (color: number, intensity: number) => ({
  emissive: color,
  emissiveIntensity: intensity,
});

const mats = {
  dark: material(0x1f2a30, 0.65, 0.32),
  slate: material(0x34444d, 0.6, 0.3),
  blue: material(BLUE, 0.55, 0.22, glow(BLUE, 0.15)),
  glass: material(0x267b9e, 0.65, 0.16, {
    transparent: true,
    opacity: 0.88,
    ...glow(BLUE, 0.08),
  }),
  white: material(0xe8f1f5, 0.25, 0.35),
  stone: material(0xc2a47e, 0.2, 0.6),
  bronze: material(0x5e432f, 0.5, 0.4),
  mirror: material(0x8dc4ea, 0.45, 0.22, glow(BLUE, 0.1)),
  gold: material(GOLD, 0.85, 0.2, glow(GOLD, 0.12)),
  goldLight: material(0xf2d58a, 0.85, 0.18, glow(0xf2d58a, 0.16)),
};

/* GEOMETRY HELPERS */
const addMesh = (
  parent: THREE.Object3D,
  geometry: THREE.BufferGeometry,
  mat: THREE.Material,
  x = 0,
  y = 0,
  z = 0,
) => {
  const mesh = new THREE.Mesh(geometry, mat);
  mesh.position.set(x, y, z);
  parent.add(mesh);
  return mesh;
};

const addBox = (
  parent: THREE.Object3D,
  w: number, h: number, d: number,
  x: number, y: number, z: number,
  mat: THREE.Material,
) => addMesh(parent, new THREE.BoxGeometry(w, h, d), mat, x, y, z);

const addCylinder = (
  parent: THREE.Object3D,
  top: number, bottom: number, height: number, y: number,
  mat: THREE.Material,
) => addMesh(parent, new THREE.CylinderGeometry(top, bottom, height, 16), mat, 0, y);

const addSphere = (parent: THREE.Object3D, radius: number, y: number, mat: THREE.Material) =>
  addMesh(parent, new THREE.SphereGeometry(radius, 48, 48), mat, 0, y);

const addTorus = (
  parent: THREE.Object3D,
  radius: number, tube: number, y: number,
  mat: THREE.Material,
  arc = Math.PI * 2,
) => addMesh(parent, new THREE.TorusGeometry(radius, tube, 12, 96, arc), mat, 0, y);

const addFrustum = (
  parent: THREE.Object3D,
  bw: number, bd: number, tw: number, td: number,
  height: number,
  mat: THREE.Material,
) => {
  const vertices = [
    -bw / 2, 0, -bd / 2, bw / 2, 0, -bd / 2, bw / 2, 0, bd / 2, -bw / 2, 0, bd / 2,
    -tw / 2, height, -td / 2, tw / 2, height, -td / 2,
    tw / 2, height, td / 2, -tw / 2, height, td / 2,
  ];
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(vertices, 3));
  geometry.setIndex([
    0, 1, 2, 0, 2, 3, 4, 6, 5, 4, 7, 6, 0, 5, 1, 0, 4, 5,
    1, 6, 2, 1, 5, 6, 2, 7, 3, 2, 6, 7, 3, 4, 0, 3, 7, 4,
  ]);
  const flat = geometry.toNonIndexed(); // crisp architectural edges
  geometry.dispose();
  flat.computeVertexNormals();
  return addMesh(parent, flat, mat);
};

const createStage = (parent: THREE.Group, targetY: number) => {
  const stage = new THREE.Group() as Stage;
  stage.userData.targetY = targetY;
  stage.position.y = targetY;
  parent.add(stage);
  buildingParts.push(stage);
  return stage;
};

const addFoundation = (parent: THREE.Group) => {
  const stage = createStage(parent, 0);
  addBox(stage, 3.1, 0.18, 3.1, 0, 0.09, 0, mats.dark);
  addBox(stage, 2.85, 0.055, 2.85, 0, 0.205, 0, mats.blue);
};

/* SHAPE HELPERS: a ring is a list of [x, z] points */
type Ring = [number, number][];

// Solid between two rings with the same number of points
const addLoft = (
  parent: THREE.Object3D, a: Ring, b: Ring,
  y0: number, y1: number, mat: THREE.Material,
) => {
  const v: number[] = [];
  const cx = b.reduce((sum, p) => sum + p[0], 0) / b.length;
  a.forEach((p, i) => {
    const j = (i + 1) % a.length;
    const q = a[j]!, r = b[i]!, t = b[j]!;
    v.push(p[0], y0, p[1], r[0], y1, r[1], q[0], y0, q[1]);
    v.push(q[0], y0, q[1], r[0], y1, r[1], t[0], y1, t[1]);
    v.push(cx, y1, 0, t[0], y1, t[1], r[0], y1, r[1]); // top cap
  });
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(v, 3));
  geometry.computeVertexNormals();
  return addMesh(parent, geometry, mat);
};

// Thin beam between two points
const addStrut = (
  parent: THREE.Object3D, a: THREE.Vector3, b: THREE.Vector3,
  radius: number, mat: THREE.Material,
) => {
  const dir = b.clone().sub(a);
  const mesh = addMesh(parent, new THREE.CylinderGeometry(radius, radius, dir.length(), 6), mat);
  mesh.position.copy(a).add(b).multiplyScalar(0.5);
  mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
};

const scaleRing = (ring: Ring, s: number): Ring => ring.map(([x, z]) => [x * s, z * s]);

/* 01: KINGDOM CENTRE (almond plan, U-shaped opening, skybridge) */
const buildKingdom = (parent: THREE.Group) => {
  const H = 6.6, OPEN = 4.1;
  const half = (y: number) => 0.7 + 0.2 * Math.sin((y / H) * Math.PI * 0.7);
  const inner = (y: number) =>
    y <= OPEN ? 0 : half(H) * 0.7 * Math.pow((y - OPEN) / (H - OPEN), 0.45);

  // Piece of the almond-shaped plan between x0 and x1
  const slice = (x0: number, x1: number, w: number): Ring => {
    const front: Ring = Array.from({ length: 13 }, (_, i) => {
      const x = x1 + ((x0 - x1) * i) / 12;
      return [x, 0.55 * Math.sqrt(Math.max(1 - 0.8 * (x / w) ** 2, 0))];
    });
    const back: Ring = front.map(([x, z]): [number, number] => [x, -z]).reverse();
    return [...front, ...back];
  };

  const levels = [0.22, 0.75, 1.3, 1.85, 2.4, 2.95, 3.5, OPEN, 4.35, 4.7, 5.15, 5.65, 6.15, H];
  for (let i = 0; i < levels.length - 1; i++) {
    const y0 = levels[i]!, y1 = levels[i + 1]!;
    const stage = createStage(parent, y0);
    const w0 = half(y0), w1 = half(y1);
    const pieces: [Ring, Ring][] = y0 < OPEN
      ? [[slice(-w0, w0, w0), slice(-w1, w1, w1)]]
      : [
          [slice(inner(y0), w0, w0), slice(inner(y1), w1, w1)],
          [slice(-w0, -inner(y0), w0), slice(-w1, -inner(y1), w1)],
        ];
    pieces.forEach(([a, b]) => {
      addLoft(stage, a, b, 0, y1 - y0, mats.mirror);
      addLoft(stage, scaleRing(a, 1.008), scaleRing(a, 1.008), 0, 0.018, mats.white);
    });
  }

  const bridge = createStage(parent, H);
  addBox(bridge, half(H) * 2, 0.11, 0.24, 0, 0.02, 0, mats.white);
};

/* 02: AL FAISALIAH (curved pyramid, sun shades, golden ball) */
const buildFaisaliah = (parent: THREE.Group) => {
  const APEX = 6.4;
  const half = (y: number) => 1.15 * (1 - Math.pow(y / APEX, 1.3));
  const square = (h: number): Ring => [[h, h], [-h, h], [-h, -h], [h, -h]];

  const columns = (stage: THREE.Group, y0: number, y1: number) =>
    square(1).forEach(([sx, sz]) => {
      const a = half(y0) + 0.025, b = half(y1) + 0.025;
      addStrut(
        stage,
        new THREE.Vector3(sx * a, 0, sz * a),
        new THREE.Vector3(sx * b, y1 - y0, sz * b),
        0.045, mats.white,
      );
    });

  for (let i = 0; i < 8; i++) {
    const y0 = 0.22 + i * 0.53;
    const stage = createStage(parent, y0);
    addLoft(stage, square(half(y0) * 0.93), square(half(y0 + 0.53) * 0.93), 0, 0.53, mats.dark);
    for (let k = 0; k < 4; k++) {
      const h = half(y0 + k * 0.132);
      const thick = k === 0 && i % 2 === 0 ? 0.075 : 0.032;
      addLoft(stage, square(h), square(h), k * 0.132, k * 0.132 + thick, mats.white);
    }
    columns(stage, y0, y0 + 0.53);
  }

  // Open frame holding the golden ball
  const ball = createStage(parent, 4.46);
  columns(ball, 4.46, 5.5);
  addSphere(ball, 0.36, 0.48, mats.gold);

  const tip = createStage(parent, 5.5);
  columns(tip, 5.5, APEX);
  addLoft(tip, square(half(5.5)), square(0.012), 0, APEX - 5.5, mats.glass);
  addCylinder(tip, 0.006, 0.025, 0.8, APEX - 5.5 + 0.35, mats.white);
};

/* 03: ABRAJ AL BAIT (stone towers, four clock faces, gilded spire) */
// Narrow window columns and pilasters on all four sides
const addStoneFacade = (parent: THREE.Object3D, size: number, h: number, columns: number) => {
  for (let side = 0; side < 4; side++) {
    const face = new THREE.Group();
    face.rotation.y = (side * Math.PI) / 2;
    parent.add(face);
    const step = (size * 0.9) / columns;
    for (let i = 0; i < columns; i++) {
      const x = -size * 0.45 + step * (i + 0.5);
      addBox(face, step * 0.45, h * 0.78, 0.02, x, h * 0.46, size / 2 + 0.008, mats.bronze);
      addBox(face, 0.025, h, 0.05, x + step / 2, h / 2, size / 2 + 0.02, mats.stone);
    }
  }
};

const addPinnacle = (parent: THREE.Object3D, x: number, y: number, z: number, s: number) => {
  addBox(parent, 0.2 * s, 0.35 * s, 0.2 * s, x, y + 0.175 * s, z, mats.stone);
  addMesh(parent, new THREE.ConeGeometry(0.15 * s, 0.45 * s, 4), mats.gold, x, y + 0.575 * s, z);
};

const addClockFace = (head: THREE.Object3D, side: number) => {
  const face = new THREE.Group();
  face.rotation.y = (side * Math.PI) / 2;
  head.add(face);

  addBox(face, 1.34, 1.34, 0.05, 0, 0.75, 0.86, mats.gold);
  addMesh(face, new THREE.CircleGeometry(0.55, 64), mats.white, 0, 0.75, 0.892);
  addTorus(face, 0.57, 0.04, 0.75, mats.goldLight).position.z = 0.9;

  for (let i = 0; i < 12; i++) {
    const a = (i * Math.PI) / 6;
    const tick = addBox(
      face, 0.025, i % 3 ? 0.07 : 0.12, 0.01,
      Math.sin(a) * 0.45, 0.75 + Math.cos(a) * 0.45, 0.9, mats.dark,
    );
    tick.rotation.z = -a;
  }

  // Hands set to ten past ten
  ([[-Math.PI / 3, 0.28], [Math.PI / 3, 0.42]] as const).forEach(([a, len]) => {
    const hand = addBox(
      face, 0.035, len, 0.015,
      Math.sin(a) * len * 0.5, 0.75 + Math.cos(a) * len * 0.5, 0.915, mats.dark,
    );
    hand.rotation.z = -a;
  });

  const gable = new THREE.Shape();
  gable.moveTo(-0.65, 0);
  gable.lineTo(0.65, 0);
  gable.lineTo(0, 0.55);
  addMesh(face, new THREE.ShapeGeometry(gable), mats.gold, 0, 1.5, 0.88);
};

const buildAbraj = (parent: THREE.Group) => {
  const base = createStage(parent, 0.22);
  addBox(base, 2.6, 0.7, 2.6, 0, 0.35, 0, mats.stone);
  addStoneFacade(base, 2.6, 0.7, 9);

  // Four side towers rising around the clock tower
  const corners: [number, number][] = [[1, 1], [-1, 1], [-1, -1], [1, -1]];
  for (let level = 0; level < 3; level++) {
    const stage = createStage(parent, 0.92 + level * 0.6);
    corners.forEach(([sx, sz]) => {
      const tower = new THREE.Group();
      tower.position.set(sx * 0.98, 0, sz * 0.98);
      stage.add(tower);
      addBox(tower, 0.55, 0.6, 0.55, 0, 0.3, 0, mats.stone);
      addStoneFacade(tower, 0.55, 0.6, 3);
      if (level === 2) addPinnacle(tower, 0, 0.6, 0, 1.4);
    });
  }

  // Central shaft
  for (let i = 0; i < 5; i++) {
    const stage = createStage(parent, 0.92 + i * 0.76);
    addBox(stage, 1.35, 0.76, 1.35, 0, 0.38, 0, mats.stone);
    addStoneFacade(stage, 1.35, 0.76, 5);
    addBox(stage, 1.43, 0.035, 1.43, 0, 0.74, 0, mats.gold);
  }

  // Flared ledge under the clock
  const ledge = createStage(parent, 4.72);
  addFrustum(ledge, 1.4, 1.4, 1.9, 1.9, 0.22, mats.bronze);

  const head = createStage(parent, 4.94);
  addBox(head, 1.7, 1.5, 1.7, 0, 0.75, 0, mats.stone);
  [0, 1, 2, 3].forEach((side) => addClockFace(head, side));
  corners.forEach(([sx, sz]) => addPinnacle(head, sx * 0.84, 1.5, sz * 0.84, 1));

  const roof = createStage(parent, 6.44);
  addFrustum(roof, 1.45, 1.45, 0.75, 0.75, 0.55, mats.stone);

  const lantern = createStage(parent, 6.99);
  addCylinder(lantern, 0.34, 0.4, 0.45, 0.225, mats.glass);
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI) / 4;
    const x = Math.cos(a) * 0.39, z = Math.sin(a) * 0.39;
    addBox(lantern, 0.045, 0.45, 0.045, x, 0.225, z, mats.gold);
  }
  addCylinder(lantern, 0.08, 0.44, 0.45, 0.67, mats.gold);

  const spire = createStage(parent, 7.88);
  addCylinder(spire, 0.025, 0.08, 0.75, 0.375, mats.goldLight);
  addSphere(spire, 0.1, 0.25, mats.gold);
  addSphere(spire, 0.065, 0.55, mats.gold);

  // Crescent opening upwards
  const crescent = createStage(parent, 8.63);
  addTorus(crescent, 0.25, 0.05, 0.22, mats.goldLight, Math.PI * 1.6).rotation.z = Math.PI * 0.7;
};

/* 04: PIF TOWER (faceted crystal, diagrid, vertical slit) */
const buildPif = (parent: THREE.Group) => {
  const H = 7.2, FLOOR = (H - 0.22) / 13;
  const width = (t: number) =>
    t < 0.4
      ? 0.82 + 0.14 * Math.sin((t / 0.4) * (Math.PI / 2))
      : 0.96 - 0.68 * Math.pow((t - 0.4) / 0.6, 1.8);

  // One half of the plan; side is 1 (right) or -1 (left)
  const halfRing = (y: number, side: number): Ring => {
    const t = y / H;
    const w = width(t), d = w * 0.75, gap = 0.015 + 0.1 * t ** 3;
    const ring: Ring = [
      [w, 0.38 * d], [0.58 * w, d], [gap, 0.66 * d],
      [gap, -0.66 * d], [0.58 * w, -d], [w, -0.38 * d],
    ];
    const signed: Ring = ring.map(([x, z]) => [x * side, z]);
    return side > 0 ? signed : signed.reverse();
  };

  for (let i = 0; i < 13; i++) {
    const y0 = 0.22 + i * FLOOR;
    const stage = createStage(parent, y0);
    [1, -1].forEach((side) => {
      const a = halfRing(y0, side), b = halfRing(y0 + FLOOR, side);
      addLoft(stage, a, b, 0, FLOOR, i % 2 ? mats.slate : mats.dark);

      const low = scaleRing(a, 1.012), high = scaleRing(b, 1.012);
      low.forEach((p, k) => {
        const j = (k + 1) % low.length;
        const q = low[j]!;
        if (Math.abs(p[0] - q[0]) < 0.001) return; // leave the slit clean
        const r = high[k]!, s = high[j]!;
        addStrut(stage, new THREE.Vector3(p[0], 0, p[1]), new THREE.Vector3(s[0], FLOOR, s[1]), 0.01, mats.white);
        addStrut(stage, new THREE.Vector3(q[0], 0, q[1]), new THREE.Vector3(r[0], FLOOR, r[1]), 0.01, mats.white);
      });
    });
  }
};

/* 05: JEDDAH TOWER (three tapering wings and a sky terrace) */
const buildJeddah = (parent: THREE.Group) => {
  const FLOOR = 0.56;
  const tops = [5.7, 6.4, 7.1]; // each wing ends at a different height

  // Plan of one wing at height y, pointing along +x
  const wing = (y: number, top: number): Ring => {
    const k = 1 - 0.88 * Math.pow(y / top, 1.5);
    const r = 1.35 * k, w = 0.62 * k;
    return [[0, -w / 2], [r, -w * 0.22], [r, w * 0.22], [0, w / 2]];
  };

  for (let i = 0; i < 13; i++) {
    const y0 = 0.22 + i * FLOOR;
    const stage = createStage(parent, y0);

    tops.forEach((top, n) => {
      if (y0 >= top) return;
      const h = Math.min(FLOOR, top - y0);
      const angle = (n * Math.PI * 2) / 3 + Math.PI / 6;
      const a = wing(y0, top), b = wing(y0 + h, top);
      addLoft(stage, a, b, 0, h, mats.mirror).rotation.y = angle;
      [0, 0.5].forEach((f) => {
        if (f * FLOOR >= h) return;
        const band = scaleRing(wing(y0 + f * FLOOR, top), 1.012);
        addLoft(stage, band, band, f * FLOOR, f * FLOOR + 0.022, mats.white).rotation.y = angle;
      });
    });

    // Central core rising above the wings
    const radius = (y: number) => 0.27 * (1 - 0.8 * (y / 7.6));
    addCylinder(stage, radius(y0 + FLOOR), radius(y0), FLOOR, FLOOR / 2, mats.slate);
  }

  // Round sky terrace
  const terrace = createStage(parent, 4.7);
  const disc = new THREE.CylinderGeometry(0.34, 0.26, 0.07, 48);
  addMesh(terrace, disc, mats.white, 0.42, 0, 0.55);

  const spire = createStage(parent, 7.5);
  addCylinder(spire, 0.006, 0.05, 0.95, 0.475, mats.white);
};

const builders = {
  jeddah: buildJeddah,
  kingdom: buildKingdom,
  faisaliah: buildFaisaliah,
  abraj: buildAbraj,
  pif: buildPif,
};

const addPlatform = (parent: THREE.Group) => {
  addMesh(parent, new THREE.CylinderGeometry(1.65, 1.8, 0.07, 64), mats.dark, 0, -0.07);
  addTorus(parent, 1.65, 0.018, -0.02, mats.blue).rotation.x = Math.PI / 2;
};

/* CAMERA FRAMING (runs while the tower is fully assembled) */
const frameBuilding = () => {
  if (!buildingGroup || !camera) return;
  const bounds = new THREE.Box3().setFromObject(buildingGroup);
  const size = bounds.getSize(new THREE.Vector3());
  const center = bounds.getCenter(new THREE.Vector3());
  const distance =
    (Math.max(size.x, size.y, size.z) /
      (2 * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)))) * 1.45;

  camera.position.set(center.x + distance * 0.25, center.y + distance * 0.1, center.z + distance);
  camera.lookAt(center);
  camera.far = distance * 5;
  camera.updateProjectionMatrix();
};

/* SCROLL-DRIVEN BUILD */
const updateBuild = (duration = 0.6) => {
  if (!assemblyTimeline) return;
  const el = scroller?.isConnected ? scroller : (document.scrollingElement as HTMLElement);
  const max = el.scrollHeight - el.clientHeight;
  // A page that can't scroll shows the finished tower
  const ratio = max > 1 ? Math.min(el.scrollTop / (max * FINISH_AT), 1) : 1;

  gsap.to(assemblyTimeline, {
    progress: motionQuery?.matches ? 1 : START + (1 - START) * ratio,
    duration,
    ease: "power2.out",
    overwrite: true,
  });
};

// Works whether the window or a layout container is scrolling
const onScroll = (event: Event) => {
  const root = document.scrollingElement as HTMLElement;
  const el = event.target === document ? root : (event.target as HTMLElement);
  // Ignore small scroll areas (tables, dropdowns, dialogs)
  const isSmall =
    el.clientHeight < window.innerHeight * 0.6 || el.scrollHeight <= el.clientHeight + 1;
  if (el !== root && isSmall) return;
  scroller = el;
  updateBuild();
};

const killAssemblyTimeline = () => {
  if (!assemblyTimeline) return;
  gsap.killTweensOf(assemblyTimeline);
  assemblyTimeline.kill();
  assemblyTimeline = null;
};

const setupScrollAnimation = () => {
  killAssemblyTimeline();
  const timeline = gsap.timeline({ paused: true });

  // slice(1): the foundation is always visible
  buildingParts.slice(1).forEach((part, i) => {
    const at = i * 0.6;
    const y = part.userData.targetY;
    timeline
      .fromTo(part.position, { y: y + 1.2 }, { y, duration: 1, ease: "power2.out" }, at)
      .fromTo(
        part.scale,
        { x: 0.001, y: 0.001, z: 0.001 },
        { x: 1, y: 1, z: 1, duration: 1, ease: "back.out(1.4)" },
        at,
      );
  });

  assemblyTimeline = timeline;
  updateBuild(0);
};

/* BUILDING FACTORY */
const disposeObject = (object: THREE.Object3D, disposeMaterials = false) => {
  object.traverse((child) => {
    const mesh = child as THREE.Mesh;
    mesh.geometry?.dispose();
    if (disposeMaterials && mesh.material) {
      [mesh.material].flat().forEach((m) => m.dispose());
    }
  });
};

const buildStructure = (type: BuildingType) => {
  if (!scene) return;
  killAssemblyTimeline();

  if (buildingGroup) {
    scene.remove(buildingGroup);
    disposeObject(buildingGroup); // keep the shared materials
  }

  buildingParts = [];
  buildingGroup = new THREE.Group();
  addFoundation(buildingGroup);
  builders[type](buildingGroup);
  addPlatform(buildingGroup);
  scene.add(buildingGroup);

  frameBuilding();
  setupScrollAnimation();
};

/* PARTICLES AND LIGHTING */
const createParticles = () => {
  if (!scene) return;
  const positions = new Float32Array(55 * 3);
  for (let i = 0; i < 55; i++) {
    positions.set(
      [(Math.random() - 0.5) * 7, Math.random() * 8, (Math.random() - 0.5) * 5],
      i * 3,
    );
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  particleSystem = new THREE.Points(
    geometry,
    new THREE.PointsMaterial({
      color: 0x75d0f5,
      size: 0.025,
      transparent: true,
      opacity: 0.55,
      depthWrite: false,
    }),
  );
  scene.add(particleSystem);
};

const setupLighting = () => {
  if (!scene) return;
  const main = new THREE.DirectionalLight(0xffffff, 2.5);
  main.position.set(5, 10, 8);
  const blue = new THREE.PointLight(BLUE, 3, 18);
  blue.position.set(-4, 5, 5);
  const gold = new THREE.PointLight(GOLD, 2, 12);
  gold.position.set(4, 3, -4);
  scene.add(new THREE.AmbientLight(0xffffff, 1.5), main, blue, gold);
};

/* RENDER AND RESIZE */
const render = (time = 0) => {
  if (isDisposed) return;
  animationFrame = requestAnimationFrame(render);
  // Time-based, so the speed is the same on 60Hz and 144Hz screens
  const delta = Math.min((time - lastFrame) / 1000, 0.05);
  lastFrame = time;
  if (!renderer || !scene || !camera || !isVisible || document.hidden) return;
  if (!motionQuery?.matches) {
    if (buildingGroup) buildingGroup.rotation.y += ROTATION_SPEED * delta;
    if (particleSystem) particleSystem.rotation.y += 0.02 * delta;
  }
  renderer.render(scene, camera);
};

const resizeScene = () => {
  const canvas = canvasRef.value;
  if (!canvas || !renderer || !camera) return;
  const { width, height } = canvas.getBoundingClientRect();
  if (width <= 0 || height <= 0) return;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, MAX_PIXEL_RATIO));
  renderer.setSize(width, height, false);
  camera.aspect = width / height;
  camera.updateProjectionMatrix();
};

/* LIFECYCLE */
const handleMotionChange = () => updateBuild(0);

const initialize = async () => {
  await nextTick();
  const canvas = canvasRef.value;
  if (!canvas || isDisposed) return;

  try {
    motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    motionQuery.addEventListener("change", handleMotionChange);

    scene = new THREE.Scene();
    camera = new THREE.PerspectiveCamera(34, 256 / 350, 0.1, 100);
    renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true,
      powerPreference: "low-power",
    });
    renderer.setClearColor(0x000000, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;

    setupLighting();
    createParticles();
    buildingType.value = getBuildingType(route.path);
    buildStructure(buildingType.value);

    document.addEventListener("scroll", onScroll, { capture: true, passive: true });
    contentObserver = new ResizeObserver(() => updateBuild());
    contentObserver.observe(document.body);
    resizeObserver = new ResizeObserver(resizeScene);
    resizeObserver.observe(canvas);
    visibilityObserver = new IntersectionObserver(([entry]) => {
      isVisible = !!entry?.isIntersecting;
    });
    visibilityObserver.observe(canvas);

    resizeScene();
    render();
  } catch (error) {
    console.error("ScrollBuilding3D initialization failed:", error);
    cleanup();
  }
};

watch(
  () => route.path,
  (path) => {
    if (!scene || isDisposed) return;
    scroller = null;
    const nextType = getBuildingType(path);
    if (nextType === buildingType.value) return;
    buildingType.value = nextType;
    buildStructure(nextType);
  },
);

const cleanup = () => {
  if (isDisposed) return;
  isDisposed = true;

  cancelAnimationFrame(animationFrame);
  document.removeEventListener("scroll", onScroll, { capture: true });
  motionQuery?.removeEventListener("change", handleMotionChange);
  killAssemblyTimeline();
  resizeObserver?.disconnect();
  contentObserver?.disconnect();
  visibilityObserver?.disconnect();

  if (scene) {
    disposeObject(scene, true);
    scene.clear();
  }
  renderer?.dispose();
  renderer?.forceContextLoss();

  renderer = null;
  camera = null;
  scene = null;
  buildingGroup = null;
  particleSystem = null;
  scroller = null;
  buildingParts = [];
};

onMounted(initialize);
onBeforeUnmount(cleanup);
</script>

<style scoped>
.landmark-widget {
  position: fixed;
  bottom: 20px;
  left: 16px;
  z-index: 40;
  display: none;
  width: 256px;
  height: 350px;
  pointer-events: none;
  isolation: isolate;
}

@media (min-width: 1024px) {
  .landmark-widget { display: block; }
}

.landmark-canvas {
  position: absolute;
  inset: 0;
  z-index: 2;
  display: block;
  width: 100%;
  height: 100%;
  filter: drop-shadow(0 14px 28px rgba(15, 111, 158, 0.3));
}

.landmark-glow,
.landmark-grid {
  position: absolute;
  z-index: 0;
}

.landmark-glow {
  width: 220px;
  height: 220px;
  bottom: 48px;
  left: 18px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(42, 169, 227, 0.22), rgba(42, 169, 227, 0.06) 48%, transparent 75%);
  filter: blur(22px);
}

.landmark-grid {
  width: 180px;
  height: 180px;
  bottom: 65px;
  left: 38px;
  opacity: 0.14;
  background-image:
    linear-gradient(rgba(42, 169, 227, 0.3) 1px, transparent 1px),
    linear-gradient(90deg, rgba(42, 169, 227, 0.3) 1px, transparent 1px);
  background-size: 22px 22px;
  mask-image: radial-gradient(circle, black, transparent 72%);
}

.landmark-caption {
  position: absolute;
  z-index: 3;
  bottom: 4px;
  left: 50%;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  width: max-content;
  max-width: 100%;
  padding: 9px 16px;
  transform: translateX(-50%);
  border: 1px solid rgba(42, 169, 227, 0.25);
  border-radius: 8px;
  background: rgba(31, 42, 48, 0.94);
  color: #e8f1f5;
  font-family: "IBM Plex Sans Arabic", sans-serif;
  font-size: 12px;
  font-weight: 700;
  white-space: nowrap;
  backdrop-filter: blur(14px);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.18);
}

.caption-line {
  width: 28px;
  height: 2px;
  margin-bottom: 2px;
  border-radius: 10px;
  background: #2aa9e3;
  box-shadow: 0 0 10px rgba(42, 169, 227, 0.6);
}

.landmark-caption small {
  color: #8daab9;
  font-size: 9px;
  font-weight: 400;
}
</style>