<template>
  <div ref="pageRoot" dir="rtl" class="contact-page full-bleed">
    <!-- ============================================
         HERO
    ============================================ -->
    <section ref="heroSection" class="hero">
      <!-- Cinematic background layers -->
      <div class="hero-bg" aria-hidden="true">
        <div class="hero-bg-image" :style="{ backgroundImage: `url('${heroImage}')` }"></div>
        <div class="hero-bg-gradient"></div>
        <div class="hero-bg-grid"></div>
        <div class="hero-bg-noise"></div>
        <div class="hero-glow hero-glow-a"></div>
        <div class="hero-glow hero-glow-b"></div>
        <canvas ref="heroCanvas" class="hero-canvas"></canvas>
      </div>

      <!-- Hero content -->
      <div class="hero-content">
        <div class="hero-copy">
          <p class="kicker">
            <span class="kicker-dot"></span>
            تواصل مباشر
          </p>

          <h1 class="hero-title">
            اتصل بنا واطلب
            <span class="hero-title-em">عرض سعر</span>
          </h1>

          <p class="hero-lead">
            نقدم حلولاً متكاملة في أعمال البنية التحتية والخرسانة والمنشآت
            المعدنية والأعمال الكهروميكانيكية والتشطيبات، مع الالتزام بالجودة
            والسلامة وكفاءة التنفيذ.
          </p>

          <div class="hero-cta">
            <a href="#contact-form" class="btn btn-primary">
              <span>أرسل طلبك الآن</span>
              <i class="pi pi-arrow-down-left" aria-hidden="true"></i>
            </a>
            <a :href="`tel:${phone.replace(/[^\d+]/g, '')}`" class="btn btn-ghost">
              <i class="pi pi-phone" aria-hidden="true"></i>
              <span dir="ltr">{{ phone }}</span>
            </a>
          </div>

          <ul v-if="portfolioStats" class="hero-stats">
            <li>
              <strong dir="ltr">{{ portfolioStats.totalProjects }}</strong>
              <span>مشروع في سجل الأعمال</span>
            </li>
            <li>
              <strong dir="ltr">{{ portfolioStats.completedProjects }}</strong>
              <span>مشروع مكتمل</span>
            </li>
            <li>
              <strong dir="ltr">{{ portfolioStats.ongoingProjects }}</strong>
              <span>مشروع قيد التنفيذ</span>
            </li>
            <li>
              <strong dir="ltr">{{ portfolioStats.workAreas }}</strong>
              <span>مجالات عمل</span>
            </li>
          </ul>
        </div>
      </div>

      <!-- Bottom scroll cue -->
      <div class="hero-scroll" aria-hidden="true">
        <span>SCROLL</span>
        <span class="hero-scroll-line"></span>
      </div>
    </section>

    <!-- ============================================
         QUICK CHANNELS
    ============================================ -->
    <ul class="wrap channels">
      <li
        v-for="(item, index) in channels"
        :key="item.label"
        class="channel-item"
        :style="{ '--i': index }"
      >
        <a
          :href="item.href"
          :target="item.external ? '_blank' : undefined"
          :rel="item.external ? 'noopener noreferrer' : undefined"
          class="channel"
        >
          <span class="channel-icon">
            <i :class="['pi', item.icon]" aria-hidden="true"></i>
          </span>
          <span class="channel-body">
            <span class="channel-label">{{ item.label }}</span>
            <strong :dir="item.ltr ? 'ltr' : 'auto'">{{ item.value }}</strong>
          </span>
          <i class="pi pi-arrow-up-left channel-arrow" aria-hidden="true"></i>
        </a>
      </li>
    </ul>

    <!-- ============================================
         CONTACT FORM
    ============================================ -->
    <section id="contact-form" class="wrap form-card reveal">
      <header>
        <p class="section-kicker"><span></span> نموذج التواصل</p>
        <h2>أرسل لنا استفسارك أو طلبك</h2>
        <p>أرسل تفاصيل استفسارك أو نطاق العمل، وسيتواصل معك فريق معراج التشييد لمناقشة متطلبات المشروع.</p>
      </header>

      <VeeForm
        v-slot="{ errors }"
        :validation-schema="contactSchema"
        class="form"
        @submit="handleSubmit"
      >
        <div class="form-row">
          <FormCustomField
            name="name"
            label="الاسم الكريم"
            placeholder="مثال: م. أحمد الشمري"
            :required="true"
            :error="errors.name"
          />
          <FormCustomField
            name="phone"
            type="tel"
            label="رقم الجوال"
            placeholder="مثال: 05XXXXXXXX"
            :required="true"
            :error="errors.phone"
          />
        </div>

        <div class="form-row">
          <FormCustomField
            name="email"
            type="email"
            label="البريد الإلكتروني"
            placeholder="name@example.com"
            :error="errors.email"
          />
          <FormCustomField
            name="subject"
            label="موضوع الطلب / الخدمة"
            placeholder="مثال: طلب تسعير مشروع مبنى تجاري"
            :required="true"
            :error="errors.subject"
          />
        </div>

        <FormCustomField
          name="message"
          as="textarea"
          label="تفاصيل الاستفسار أو نطاق العمل"
          placeholder="يرجى كتابة تفاصيل المشروع، الموقع التقريبي، المساحة، أو أي متطلبات خاصة..."
          :rows="6"
          :required="true"
          :error="errors.message"
        />

        <Transition name="fade">
          <div v-if="successMessage" class="alert alert-success" role="status">
            <i class="pi pi-check-circle" aria-hidden="true"></i>
            <span>{{ successMessage }}</span>
          </div>
        </Transition>
        <Transition name="fade">
          <div v-if="errorMessage" class="alert alert-error" role="alert">
            <i class="pi pi-exclamation-circle" aria-hidden="true"></i>
            <span>{{ errorMessage }}</span>
          </div>
        </Transition>

        <button type="submit" class="submit" :disabled="isSubmitting">
          <span>{{ isSubmitting ? "جاري الإرسال..." : "إرسال الرسالة الآن" }}</span>
          <i
            :class="['pi', isSubmitting ? 'pi-spin pi-spinner' : 'pi-send']"
            aria-hidden="true"
          ></i>
        </button>
      </VeeForm>
    </section>

    <!-- ============================================
         COMPANY INFO AND MAP
    ============================================ -->
    <section class="wrap info-grid reveal" :class="{ 'no-map': !mapSrc }">
      <aside class="details">
        <p class="section-kicker light"><span></span> المقر والبيانات</p>
        <h2>زورونا في مقرنا</h2>

        <div class="detail">
          <span class="detail-icon"><i class="pi pi-map-marker" aria-hidden="true"></i></span>
          <div>
            <span>المقر الرئيسي</span>
            <strong>{{ address }}</strong>
          </div>
        </div>

        <div v-if="workingHours" class="detail">
          <span class="detail-icon"><i class="pi pi-clock" aria-hidden="true"></i></span>
          <div>
            <span>أوقات العمل الرسمية</span>
            <strong>{{ workingHours }}</strong>
          </div>
        </div>

        <div class="commitment">
          <span class="detail-icon"><i class="pi pi-verified" aria-hidden="true"></i></span>
          <div>
            <strong>الجودة والسلامة</strong>
            <p>نلتزم بأعلى معايير الجودة والسلامة وكفاءة التنفيذ في أعمالنا.</p>
          </div>
        </div>
      </aside>

      <div v-if="mapSrc" class="map-card" aria-labelledby="map-title">
        <header class="map-head">
          <span class="map-pin">
            <i class="pi pi-map-marker" aria-hidden="true"></i>
          </span>
          <div class="map-info">
            <h2 id="map-title">موقعنا على الخريطة</h2>
            <p>{{ address }}</p>
          </div>
          <a
            :href="directionsUrl"
            class="directions"
            target="_blank"
            rel="noopener noreferrer"
          >
            <i class="pi pi-directions" aria-hidden="true"></i>
            احصل على الاتجاهات
          </a>
        </header>

        <iframe
          :src="mapSrc"
          class="map"
          title="موقع الشركة"
          loading="lazy"
          allowfullscreen
          referrerpolicy="no-referrer-when-downgrade"
        ></iframe>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onBeforeUnmount, nextTick } from "vue";
import { useApiMethods } from "~/composables/useApiMethods";
import { API_ENDPOINTS } from "~/config/endpoints";
import { useContactSchema } from "~/schemas/contact";
import type { CompanyInfo, Project } from "~/types";
import { demoServiceImage } from "~/utils/demoImages";

import * as THREE from "three";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

definePageMeta({ key: (r) => r.fullPath });

/* ================================================
   SETUP
================================================ */

const { getMethod, submitMethod } = useApiMethods();
const heroImage = demoServiceImage("infrastructure-works");
const company = ref<CompanyInfo | null>(null);
const portfolioStats = ref<{
  totalProjects: number;
  completedProjects: number;
  ongoingProjects: number;
  workAreas: number;
} | null>(null);
const contactSchema = useContactSchema();

const isSubmitting = ref(false);
const successMessage = ref("");
const errorMessage = ref("");

const pageRoot = ref<HTMLElement | null>(null);
const heroSection = ref<HTMLElement | null>(null);
const heroCanvas = ref<HTMLCanvasElement | null>(null);

useHead({
  title: "اتصل بنا | شركة معراج التشييد للمقاولات العامة",
  meta: [
    {
      name: "description",
      content:
        "تواصل مع معراج التشييد للمقاولات العامة لطلب عرض سعر أو الاستفسار عن خدمات البناء والتشييد.",
    },
  ],
});

/* ================================================
   COMPUTED DATA
================================================ */

const info = computed<any>(() => company.value ?? {});
const phone = computed<string>(() => info.value.phone || "0563997773");
const email = computed<string>(() => info.value.email || "Info@mirajaltasheed.com");
const supportEmail = computed<string>(
  () => info.value.emailSupport || "Ahmed.abbas@mirajaltasheed.com",
);
const website = computed<string>(
  () => info.value.website || "https://www.mirajaltasheed.com",
);
const address = computed<string>(
  () =>
    info.value.addressAr ||
    info.value.address ||
    "الرياض، المملكة العربية السعودية",
);
const workingHours = computed<string>(() => info.value.workingHours || "");

const whatsappUrl = computed<string>(() => {
  const configuredWhatsapp =
    info.value.socialLinks?.whatsapp || info.value.whatsapp || phone.value;

  // WhatsApp's wa.me endpoint expects an international number without + or spaces.
  let number = String(configuredWhatsapp).replace(/\D/g, "");

  // Company numbers are Saudi-based; convert a local 05XXXXXXXX number to 9665XXXXXXXX.
  if (number.startsWith("0")) number = `966${number.slice(1)}`;

  if (number) return `https://wa.me/${number}`;
  return "";
});

const mapSrc = computed<string>(() => {
  const url: string = info.value.mapEmbedUrl || "";
  if (!url.includes("output=embed")) return url;
  try {
    const next = new URL(url);
    next.searchParams.set("z", "17");
    return next.toString();
  } catch {
    return url;
  }
});

const directionsUrl = computed(
  () =>
    `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
      address.value,
    )}`,
);

const channels = computed(() => [
  ...(whatsappUrl.value
    ? [
        {
          icon: "pi-whatsapp",
          label: "واتساب",
          value: "ابدأ المحادثة",
          href: whatsappUrl.value,
          ltr: false,
          external: true,
        },
      ]
    : []),
  {
    icon: "pi-envelope",
    label: "البريد الإلكتروني",
    value: "أرسل الآن",
    href: `mailto:${email.value}`,
    ltr: true,
    external: false,
  },
]);

/* ================================================
   API
================================================ */

onMounted(async () => {
  try {
    const [companyResponse, projectsResponse, servicesResponse] =
      await Promise.all([
        getMethod(API_ENDPOINTS.PUBLIC.COMPANY_INFO),
        getMethod(API_ENDPOINTS.PUBLIC.PROJECTS),
        getMethod(API_ENDPOINTS.PUBLIC.SERVICES),
      ]);

    if (companyResponse?.data) company.value = companyResponse.data;
    if (projectsResponse === null || servicesResponse === null) {
      throw new Error("Failed to load project or service statistics");
    }

    const projects: Project[] = Array.isArray(projectsResponse?.data)
      ? projectsResponse.data
      : [];
    const services: unknown[] = Array.isArray(servicesResponse?.data)
      ? servicesResponse.data
      : [];
    portfolioStats.value = {
      totalProjects: projects.length,
      completedProjects: projects.filter(
        (project) => project.status === "completed",
      ).length,
      ongoingProjects: projects.filter(
        (project) => project.status === "in_progress",
      ).length,
      workAreas: services.length,
    };
  } catch (error) {
    console.error("Failed to load contact page data:", error);
  }
});

/* ================================================
   FORM
================================================ */

const handleSubmit = async (
  values: Record<string, any>,
  { resetForm }: { resetForm: () => void },
) => {
  isSubmitting.value = true;
  successMessage.value = "";
  errorMessage.value = "";

  try {
    const res = await submitMethod(
      API_ENDPOINTS.PUBLIC.CONTACT_SUBMIT,
      false,
      values,
    );
    if (res?.success || res?.key === "success") {
      successMessage.value =
        res?.message ||
        "تم إرسال رسالتكم بنجاح! سيتواصل معكم فريق العمل في أقرب وقت.";
      resetForm();
    } else {
      errorMessage.value =
        res?.message ||
        "حدث خطأ أثناء إرسال الرسالة، يرجى المحاولة مرة أخرى.";
    }
  } catch (err: any) {
    errorMessage.value =
      err?.message || "تعذر إرسال الرسالة، يرجى التحقق من الاتصال.";
  } finally {
    isSubmitting.value = false;
  }
};

/* ================================================
   THREE.JS — HERO WIREFRAME TOWER
================================================ */

let renderer: THREE.WebGLRenderer | null = null;
let scene: THREE.Scene | null = null;
let camera: THREE.PerspectiveCamera | null = null;
let towerGroup: THREE.Group | null = null;
let haloRing: THREE.LineLoop | null = null;
let haloRing2: THREE.LineLoop | null = null;

let animationFrame = 0;
let elapsed = 0;
let isHeroVisible = true;

let resizeObserver: ResizeObserver | null = null;
let visibilityObserver: IntersectionObserver | null = null;

/** Make a wireframe rectangle outline at (x,y,z) of size (w,h) */
function makeRectOutline(
  w: number,
  h: number,
  color: number,
  opacity: number,
) {
  const hw = w / 2;
  const hh = h / 2;
  const pts = [
    new THREE.Vector3(-hw, -hh, 0),
    new THREE.Vector3(hw, -hh, 0),
    new THREE.Vector3(hw, hh, 0),
    new THREE.Vector3(-hw, hh, 0),
  ];
  const geo = new THREE.BufferGeometry().setFromPoints(pts);
  const mat = new THREE.LineBasicMaterial({
    color,
    transparent: true,
    opacity,
  });
  return new THREE.LineLoop(geo, mat);
}

/** Make a circle outline */
function makeCircle(radius: number, color: number, opacity: number, seg = 96) {
  const pts: THREE.Vector3[] = [];
  for (let i = 0; i < seg; i++) {
    const t = (i / seg) * Math.PI * 2;
    pts.push(new THREE.Vector3(Math.cos(t) * radius, Math.sin(t) * radius, 0));
  }
  const geo = new THREE.BufferGeometry().setFromPoints(pts);
  const mat = new THREE.LineBasicMaterial({
    color,
    transparent: true,
    opacity,
  });
  return new THREE.LineLoop(geo, mat);
}

function disposeThree() {
  cancelAnimationFrame(animationFrame);

  resizeObserver?.disconnect();
  visibilityObserver?.disconnect();
  resizeObserver = null;
  visibilityObserver = null;

  if (scene) {
    const geometries = new Set<THREE.BufferGeometry>();
    const materials = new Set<THREE.Material>();

    scene.traverse((obj) => {
      const d = obj as THREE.Mesh;
      if (d.geometry) geometries.add(d.geometry);
      if (d.material) {
        const mats = Array.isArray(d.material) ? d.material : [d.material];
        mats.forEach((m) => materials.add(m));
      }
    });

    geometries.forEach((g) => g.dispose());
    materials.forEach((m) => m.dispose());
  }

  renderer?.dispose();

  renderer = null;
  scene = null;
  camera = null;
  towerGroup = null;
  haloRing = null;
  haloRing2 = null;
}

function buildTower(): THREE.Group {
  const group = new THREE.Group();

  const base = 0x2aa9e3;
  const accent = 0x7dd0f3;
  const dim = 0x1a4a66;

  /* ---- Stacked rectangles forming a tower silhouette ---- */
  const tiers = [
    { y: -3.4, w: 4.4, h: 1.4 },
    { y: -1.7, w: 3.9, h: 1.4 },
    { y: 0.0, w: 3.4, h: 1.4 },
    { y: 1.7, w: 2.9, h: 1.4 },
    { y: 3.4, w: 2.4, h: 1.4 },
  ];

  tiers.forEach((t, i) => {
    const r = makeRectOutline(
      t.w,
      t.h,
      i === tiers.length - 1 ? accent : base,
      0.55 + i * 0.06,
    );
    r.position.set(0, t.y, 0);
    group.add(r);

    /* Corner points */
    const pts = [
      new THREE.Vector3(-t.w / 2, t.y - t.h / 2, 0),
      new THREE.Vector3(t.w / 2, t.y - t.h / 2, 0),
      new THREE.Vector3(t.w / 2, t.y + t.h / 2, 0),
      new THREE.Vector3(-t.w / 2, t.y + t.h / 2, 0),
    ];
    const pgeo = new THREE.BufferGeometry().setFromPoints(pts);
    const pmat = new THREE.PointsMaterial({
      color: accent,
      size: 0.09,
      transparent: true,
      opacity: 0.95,
    });
    group.add(new THREE.Points(pgeo, pmat));
  });

  /* ---- Vertical spines connecting tier corners ---- */
  const spineMat = new THREE.LineBasicMaterial({
    color: dim,
    transparent: true,
    opacity: 0.45,
  });
  const bottom = tiers[0];
  const top = tiers[tiers.length - 1];

  /* Left & right front edges */
  [-1, 1].forEach((sign) => {
    const geo = new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3((sign * bottom.w) / 2, bottom.y - bottom.h / 2, 0),
      new THREE.Vector3((sign * top.w) / 2, top.y + top.h / 2, 0),
    ]);
    group.add(new THREE.Line(geo, spineMat));
  });

  /* ---- Diagonal cross braces on the front face ---- */
  const braceMat = new THREE.LineBasicMaterial({
    color: base,
    transparent: true,
    opacity: 0.22,
  });
  for (let i = 0; i < tiers.length - 1; i++) {
    const a = tiers[i];
    const b = tiers[i + 1];
    const geoA = new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(-a.w / 2, a.y + a.h / 2, 0),
      new THREE.Vector3(b.w / 2, b.y - b.h / 2, 0),
    ]);
    const geoB = new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(a.w / 2, a.y + a.h / 2, 0),
      new THREE.Vector3(-b.w / 2, b.y - b.h / 2, 0),
    ]);
    group.add(new THREE.Line(geoA, braceMat));
    group.add(new THREE.Line(geoB, braceMat));
  }

  /* ---- Halo rings (elliptical, orbiting) ---- */
  haloRing = makeCircle(6.4, accent, 0.18);
  haloRing.rotation.x = Math.PI / 2.6;
  haloRing.position.y = -3.6;
  group.add(haloRing);

  haloRing2 = makeCircle(7.6, base, 0.1, 120);
  haloRing2.rotation.x = Math.PI / 2.6;
  haloRing2.position.y = -3.6;
  group.add(haloRing2);

  return group;
}

function initHeroScene() {
  const canvas = heroCanvas.value;
  const parent = canvas?.parentElement;
  if (!canvas || !parent) return;

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  try {
    const width = parent.clientWidth;
    const height = parent.clientHeight;
    if (!width || !height) return;

    scene = new THREE.Scene();

    camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 100);
    camera.position.set(0, 1.2, 15);
    camera.lookAt(0, 0, 0);

    renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true,
      powerPreference: "low-power",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.6));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);

    towerGroup = buildTower();

    /* Push tower toward the visual LEFT (away from RTL text) */
    const cameraRight = new THREE.Vector3(1, 0, 0).applyQuaternion(
      camera.quaternion,
    );
    const offset = width < 768 ? -1.2 : -3.6;
    towerGroup.position.copy(cameraRight).multiplyScalar(offset);

    scene.add(new THREE.AmbientLight(0xffffff, 1));
    scene.add(towerGroup);

    visibilityObserver = new IntersectionObserver(([entry]) => {
      isHeroVisible = !!entry?.isIntersecting;
    });
    visibilityObserver.observe(parent);

    resizeObserver = new ResizeObserver(() => {
      if (!renderer || !camera || !parent) return;
      const w = parent.clientWidth;
      const h = parent.clientHeight;
      if (!w || !h) return;

      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.6));

      const o = w < 768 ? -1.2 : -3.6;
      const right = new THREE.Vector3(1, 0, 0).applyQuaternion(
        camera.quaternion,
      );
      towerGroup?.position.copy(right).multiplyScalar(o);
    });
    resizeObserver.observe(parent);

    const animate = () => {
      animationFrame = requestAnimationFrame(animate);
      if (!renderer || !scene || !camera || !isHeroVisible) return;
      if (document.hidden) return;

      elapsed += 0.008;

      if (towerGroup) {
        towerGroup.rotation.y = Math.sin(elapsed * 0.4) * 0.35;
        towerGroup.position.y = Math.sin(elapsed * 0.6) * 0.12;
      }
      if (haloRing) haloRing.rotation.z += 0.0015;
      if (haloRing2) haloRing2.rotation.z -= 0.001;

      renderer.render(scene, camera);
    };
    animate();
  } catch (err) {
    console.warn("Three.js hero scene failed:", err);
    disposeThree();
  }
}

/* ================================================
   GSAP — ENTRANCE + SCROLL
================================================ */

let gsapCtx: gsap.Context | null = null;
const interactionCleanups: Array<() => void> = [];

function initAnimations() {
  const root = pageRoot.value;
  if (!root) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  gsap.registerPlugin(ScrollTrigger);

  gsapCtx = gsap.context(() => {
    /* ---- Hero entrance ---- */
    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

    tl.fromTo(
      ".hero .kicker",
      { autoAlpha: 0, y: 14 },
      { autoAlpha: 1, y: 0, duration: 0.55 },
    )
      .fromTo(
        ".hero-title",
        { autoAlpha: 0, y: 40, filter: "blur(10px)" },
        { autoAlpha: 1, y: 0, filter: "blur(0px)", duration: 1.1 },
        "-=0.25",
      )
      .fromTo(
        ".hero-lead",
        { autoAlpha: 0, y: 22 },
        { autoAlpha: 1, y: 0, duration: 0.75 },
        "-=0.55",
      )
      .fromTo(
        ".hero-cta .btn",
        { autoAlpha: 0, y: 16 },
        { autoAlpha: 1, y: 0, duration: 0.6, stagger: 0.1 },
        "-=0.4",
      )
      .fromTo(
        ".hero-stats li",
        { autoAlpha: 0, y: 14 },
        { autoAlpha: 1, y: 0, duration: 0.5, stagger: 0.08 },
        "-=0.35",
      )
      .fromTo(
        ".hero-scroll",
        { autoAlpha: 0 },
        { autoAlpha: 1, duration: 0.8 },
        "-=0.2",
      );

    /* ---- Channels stagger ---- */
    gsap.fromTo(
      ".channel-item",
      { autoAlpha: 0, y: 30 },
      {
        autoAlpha: 1,
        y: 0,
        duration: 0.65,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".channels",
          start: "top 85%",
          once: true,
        },
      },
    );

    /* ---- Generic reveal ---- */
    gsap.utils.toArray<HTMLElement>(".reveal").forEach((el) => {
      gsap.fromTo(
        el,
        { autoAlpha: 0, y: 40 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
        },
      );
    });

    /* ---- Form rows stagger ---- */
    gsap.fromTo(
      ".form-row, .form > :not(.form-row):not(.submit)",
      { autoAlpha: 0, y: 16 },
      {
        autoAlpha: 1,
        y: 0,
        duration: 0.55,
        stagger: 0.08,
        ease: "power2.out",
        scrollTrigger: { trigger: ".form", start: "top 85%", once: true },
      },
    );

    /* ---- Hero parallax on canvas ---- */
    gsap.to(".hero-canvas", {
      yPercent: 12,
      ease: "none",
      scrollTrigger: {
        trigger: ".hero",
        start: "top top",
        end: "bottom top",
        scrub: 1,
      },
    });

    gsap.to(".hero-glow-a", {
      y: 90,
      ease: "none",
      scrollTrigger: {
        trigger: ".hero",
        start: "top top",
        end: "bottom top",
        scrub: 1,
      },
    });

    /* ---- Map card ---- */
    gsap.fromTo(
      ".map-card",
      { autoAlpha: 0, scale: 0.97, y: 28 },
      {
        autoAlpha: 1,
        scale: 1,
        y: 0,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".info-grid",
          start: "top 85%",
          once: true,
        },
      },
    );

    /* ---- Contact details: sequential information reveal ---- */
    gsap.fromTo(
      ".details .detail, .details .commitment",
      { autoAlpha: 0, x: 24 },
      {
        autoAlpha: 1,
        x: 0,
        duration: 0.65,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".details",
          start: "top 82%",
          once: true,
        },
      },
    );

    /* ---- Form heading and submit affordance ---- */
    gsap.fromTo(
      ".form-card header",
      { autoAlpha: 0, y: 22 },
      {
        autoAlpha: 1,
        y: 0,
        duration: 0.7,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".form-card",
          start: "top 84%",
          once: true,
        },
      },
    );

    /* ---- Channel card micro-interactions ---- */
    root.querySelectorAll<HTMLElement>(".channel").forEach((card) => {
      const icon = card.querySelector<HTMLElement>(".channel-icon");
      const arrow = card.querySelector<HTMLElement>(".channel-arrow");

      const enter = () => {
        gsap.to(icon, {
          rotation: -7,
          scale: 1.08,
          duration: 0.35,
          ease: "back.out(2)",
          overwrite: true,
        });
        gsap.to(arrow, {
          x: -4,
          y: -4,
          duration: 0.3,
          ease: "power2.out",
          overwrite: true,
        });
      };

      const leave = () => {
        gsap.to(icon, {
          rotation: 0,
          scale: 1,
          duration: 0.3,
          ease: "power2.out",
          overwrite: true,
        });
        gsap.to(arrow, {
          x: 0,
          y: 0,
          duration: 0.3,
          ease: "power2.out",
          overwrite: true,
        });
      };

      card.addEventListener("mouseenter", enter);
      card.addEventListener("mouseleave", leave);
      interactionCleanups.push(() => {
        card.removeEventListener("mouseenter", enter);
        card.removeEventListener("mouseleave", leave);
      });
    });

    /* ---- Map pin breathing motion ---- */
    gsap.to(".map-pin", {
      y: -4,
      duration: 1.8,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
    });

    ScrollTrigger.refresh();
  }, root);
}

/* ================================================
   LIFECYCLE
================================================ */

onMounted(async () => {
  await nextTick();
  initHeroScene();
  initAnimations();
});

onBeforeUnmount(() => {
  interactionCleanups.forEach((cleanup) => cleanup());
  interactionCleanups.length = 0;

  gsapCtx?.revert();
  gsapCtx = null;
  disposeThree();
});
</script>

<style lang="scss" scoped>
/* ================================================
   DESIGN TOKENS
================================================ */

.contact-page {
  --navy: #0f1c24;
  --navy-2: #16232b;
  --navy-3: #1f323d;
  --blue: #2aa9e3;
  --blue-light: #7dd0f3;
  --blue-dark: #0b6590;
  --muted: #5b6b75;
  --line: #dde5ea;
  --soft: #f4f7f9;
  --gutter: clamp(18px, 4vw, 40px);

  position: relative;
  overflow-x: clip;
  padding-bottom: clamp(64px, 8vw, 112px);
  background: var(--soft);
  color: var(--navy);
  font-family: "Cairo", sans-serif;
  line-height: 1.8;
}

.contact-page *,
.contact-page *::before,
.contact-page *::after {
  box-sizing: border-box;
}

.contact-page :where(h1, h2, p, ul) {
  margin: 0;
  padding: 0;
}

.contact-page ul {
  list-style: none;
}

.contact-page a:focus-visible,
.submit:focus-visible,
.btn:focus-visible {
  outline: 3px solid var(--blue);
  outline-offset: 3px;
}

.wrap {
  width: min(100% - 2 * var(--gutter), 1280px);
  margin-inline: auto;
}

/* ================================================
   HERO
================================================ */

.hero {
  position: relative;
  isolation: isolate;
  overflow: hidden;
  min-height: clamp(680px, 92vh, 880px);
  display: flex;
  align-items: center;
  padding-block: clamp(72px, 10vw, 140px) clamp(96px, 12vw, 160px);
  color: #fff;
}

/* ---- Cinematic background ---- */

.hero-bg {
  position: absolute;
  inset: 0;
  z-index: 0;
  overflow: hidden;
  pointer-events: none;
}

.hero-bg-image {
  position: absolute;
  inset: 0;
  background-position: center;
  background-size: cover;
  opacity: 0.35;
}

.hero-bg-gradient {
  position: absolute;
  inset: 0;
  background:
    radial-gradient(
      ellipse 70% 60% at 80% 20%,
      rgba(42, 169, 227, 0.18),
      transparent 60%
    ),
    radial-gradient(
      ellipse 60% 50% at 10% 90%,
      rgba(11, 101, 144, 0.28),
      transparent 60%
    ),
    linear-gradient(
      180deg,
      rgba(22, 35, 43, 0.82) 0%,
      rgba(22, 35, 43, 0.88) 55%,
      rgba(22, 35, 43, 0.94) 100%
    );
}

.hero-bg-grid {
  position: absolute;
  inset: 0;
  opacity: 0.55;
  background-image:
    linear-gradient(rgba(125, 208, 243, 0.06) 1px, transparent 1px),
    linear-gradient(90deg, rgba(125, 208, 243, 0.06) 1px, transparent 1px);
  background-size: 64px 64px;
  mask-image: radial-gradient(
    ellipse 80% 70% at 50% 40%,
    black 30%,
    transparent 85%
  );
}

.hero-bg-noise {
  position: absolute;
  inset: 0;
  opacity: 0.06;
  background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='140' height='140'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%25' height='100%25' filter='url(%23n)' opacity='0.55'/></svg>");
  mix-blend-mode: overlay;
}

.hero-glow {
  position: absolute;
  border-radius: 50%;
  filter: blur(120px);
}

.hero-glow-a {
  top: -180px;
  left: -140px;
  width: 560px;
  height: 560px;
  background: radial-gradient(circle, rgba(42, 169, 227, 0.4), transparent 70%);
}

.hero-glow-b {
  bottom: -220px;
  right: -160px;
  width: 560px;
  height: 560px;
  background: radial-gradient(circle, rgba(11, 101, 144, 0.45), transparent 70%);
}

.hero-canvas {
  position: absolute;
  inset: 0;
  display: block;
  width: 100% !important;
  height: 100% !important;
  opacity: 0.95;
  pointer-events: none;
}

/* ---- Content ---- */

.hero-content {
  position: relative;
  z-index: 2;
  width: min(100% - 2 * var(--gutter), 1280px);
  margin-inline: auto;
}

.hero-copy {
  max-width: 660px;
  // margin-inline-start: auto;
  text-align: right;
}

.kicker {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 8px 16px;
  border: 1px solid rgba(125, 208, 243, 0.35);
  border-radius: 100px;
  background: rgba(42, 169, 227, 0.08);
  color: var(--blue-light);
  font-size: 13px;
  font-weight: 600;
  backdrop-filter: blur(8px);
}

.kicker-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--blue);
  box-shadow: 0 0 12px var(--blue);
}

.contact-page h1.hero-title {
  margin-block: 20px 20px;
  font-family: "Cairo", sans-serif;
  font-size: clamp(38px, 5.6vw, 76px);
  font-weight: 700;
  line-height: 1.25;
  letter-spacing: -0.02em;
  text-wrap: balance;
  color: #fff;
}

.hero-title-em {
  display: inline-block;
  color: var(--blue-light);
  position: relative;
}

.hero-title-em::after {
  content: "";
  position: absolute;
  bottom: 0.08em;
  left: 0;
  right: 0;
  height: 2px;
  background: linear-gradient(90deg, transparent, var(--blue), transparent);
  opacity: 0.7;
}

.hero-lead {
  max-width: 56ch;
  color: #b9cbd5;
  font-size: clamp(15px, 1.35vw, 18px);
  line-height: 2;
}

/* ---- CTA buttons ---- */

.hero-cta {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 32px;
}

.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  min-height: 54px;
  padding: 0 26px;
  border-radius: 10px;
  font-size: 14px;
  font-weight: 700;
  text-decoration: none;
  transition:
    background-color 0.25s ease,
    color 0.25s ease,
    border-color 0.25s ease,
    transform 0.25s ease,
    box-shadow 0.25s ease;
}

.btn-primary {
  background: var(--blue);
  color: var(--navy);
  box-shadow: 0 12px 30px rgba(42, 169, 227, 0.35);
}

.btn-primary:hover {
  background: var(--blue-light);
  transform: translateY(-2px);
  box-shadow: 0 16px 36px rgba(42, 169, 227, 0.45);
}

.btn-ghost {
  background: rgba(255, 255, 255, 0.04);
  color: #fff;
  border: 1px solid rgba(255, 255, 255, 0.25);
  backdrop-filter: blur(8px);
}

.btn-ghost:hover {
  background: rgba(255, 255, 255, 0.1);
  border-color: var(--blue);
  transform: translateY(-2px);
}

/* ---- Stats strip ---- */

.hero-stats {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 0;
  margin-top: 44px;
  padding-top: 26px;
  border-top: 1px solid rgba(125, 208, 243, 0.18);
}

.hero-stats li {
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding-inline-start: 20px;
  border-inline-start: 1px solid rgba(125, 208, 243, 0.15);
}

.hero-stats li:first-child {
  border-inline-start: 0;
  padding-inline-start: 0;
}

.hero-stats strong {
  color: #fff;
  font-size: clamp(22px, 2.4vw, 30px);
  font-weight: 800;
  line-height: 1;
  letter-spacing: -0.02em;
}

.hero-stats span {
  color: #93a8b4;
  font-size: 12px;
  letter-spacing: 0.04em;
}

/* ---- Scroll cue ---- */

.hero-scroll {
  position: absolute;
  bottom: 34px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 2;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  color: rgba(199, 216, 225, 0.5);
  font-size: 9px;
  letter-spacing: 0.35em;
  direction: ltr;
}

.hero-scroll-line {
  width: 1px;
  height: 46px;
  background: linear-gradient(
    to bottom,
    rgba(125, 208, 243, 0.6),
    transparent
  );
  position: relative;
  overflow: hidden;
}

.hero-scroll-line::after {
  content: "";
  position: absolute;
  top: -100%;
  left: 0;
  width: 100%;
  height: 100%;
  background: linear-gradient(
    to bottom,
    transparent,
    var(--blue-light),
    transparent
  );
  animation: scrollDot 2s ease-in-out infinite;
}

@keyframes scrollDot {
  0% {
    top: -100%;
  }
  100% {
    top: 100%;
  }
}

/* ================================================
   CHANNELS
================================================ */

.contact-page .channels {
  position: relative;
  z-index: 3;
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  margin-top: -60px;
}

.channel-item {
  display: flex;
  flex: 1 1 280px;
  min-width: 0;
}

.channel {
  position: relative;
  display: flex;
  flex: 1;
  align-items: center;
  gap: 16px;
  min-width: 0;
  padding: 22px 24px;
  border-radius: 16px;
  background: #fff;
  color: inherit;
  text-decoration: none;
  overflow: hidden;
  box-shadow:
    0 4px 6px rgba(15, 28, 36, 0.04),
    0 20px 40px -10px rgba(15, 28, 36, 0.12);
  transition:
    transform 0.35s cubic-bezier(0.22, 1, 0.36, 1),
    box-shadow 0.35s ease,
    border-color 0.35s ease;
  border: 1px solid transparent;
}

.channel:hover {
  transform: translateY(-6px);
  border-color: rgba(42, 169, 227, 0.25);
  box-shadow:
    0 6px 10px rgba(15, 28, 36, 0.05),
    0 30px 60px -15px rgba(15, 28, 36, 0.2);
}

.channel-icon {
  display: grid;
  flex-shrink: 0;
  width: 54px;
  height: 54px;
  place-items: center;
  border-radius: 12px;
  background: linear-gradient(135deg, #e6f5fc, #cfeaf8);
  color: var(--blue-dark);
  font-size: 22px;
  transition:
    background-color 0.35s ease,
    color 0.35s ease,
    transform 0.35s ease;
}

.channel:hover .channel-icon {
  background: linear-gradient(135deg, var(--blue), var(--blue-light));
  color: var(--navy);
  transform: rotate(-6deg) scale(1.05);
}

.channel-body {
  flex: 1;
  min-width: 0;
}

.channel-label {
  display: block;
  color: var(--muted);
  font-size: 12.5px;
}

.channel strong {
  display: block;
  overflow-wrap: anywhere;
  color: var(--navy);
  font-size: 17px;
  font-weight: 700;
  text-align: right;
}

.channel-arrow {
  color: var(--blue-dark);
  transition: transform 0.3s ease;
}

.channel:hover .channel-arrow {
  transform: translate(4px, -4px);
}

/* ================================================
   FORM
================================================ */

.form-card {
  margin-top: 28px;
  padding: clamp(24px, 4vw, 48px);
  border-radius: 18px;
  background: #fff;
  box-shadow:
    0 1px 2px rgba(15, 28, 36, 0.04),
    0 20px 50px -20px rgba(15, 28, 36, 0.12);
  border: 1px solid var(--line);
}

.form-card header {
  margin-bottom: 32px;
}

.section-kicker {
  display: flex;
  align-items: center;
  gap: 10px;
  color: var(--blue-dark);
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.05em;
}

.section-kicker > span {
  width: 26px;
  height: 2px;
  background: var(--blue);
  flex-shrink: 0;
}

.section-kicker.light {
  color: var(--blue-light);
}

.contact-page h2 {
  margin-top: 10px;
  font-family: "Cairo", sans-serif;
  font-size: clamp(22px, 2.4vw, 28px);
  font-weight: 700;
  line-height: 1.5;
  color: var(--navy);
}

.form-card header > p:not(.section-kicker) {
  margin-top: 8px;
  color: var(--muted);
  font-size: 14px;
}

.form {
  display: grid;
  gap: 20px;
}

.form-row {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 20px;
}

.form :deep(label) {
  display: block;
  margin-bottom: 8px;
  color: var(--navy);
  font-size: 13.5px;
  font-weight: 700;
}

.form :deep(input),
.form :deep(textarea) {
  width: 100%;
  min-height: 52px;
  padding: 12px 16px;
  border: 1px solid var(--line);
  border-radius: 10px;
  background: var(--soft);
  color: var(--navy);
  font: inherit;
  font-size: 15px;
  transition:
    border-color 0.25s ease,
    background-color 0.25s ease,
    box-shadow 0.25s ease;
}

.form :deep(textarea) {
  resize: vertical;
}

.form :deep(input:focus),
.form :deep(textarea:focus) {
  border-color: var(--blue);
  outline: none;
  background: #fff;
  box-shadow: 0 0 0 4px rgba(42, 169, 227, 0.16);
}

.alert {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 14px 18px;
  border: 1px solid;
  border-radius: 10px;
  font-size: 14px;
}

.alert-success {
  border-color: #a7e3c9;
  background: #ecfaf4;
  color: #0b6446;
}

.alert-error {
  border-color: #f4c0c0;
  background: #fdf0f0;
  color: #9b1c1c;
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.25s ease, transform 0.25s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
  transform: translateY(-6px);
}

.submit {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  width: 100%;
  min-height: 56px;
  border: 0;
  border-radius: 12px;
  background: linear-gradient(135deg, var(--blue), var(--blue-dark));
  color: #fff;
  font: inherit;
  font-size: 16px;
  font-weight: 700;
  cursor: pointer;
  overflow: hidden;
  transition:
    box-shadow 0.3s ease,
    transform 0.3s ease,
    filter 0.3s ease;
}

.submit:hover:not(:disabled) {
  box-shadow: 0 12px 30px rgba(42, 169, 227, 0.4);
  transform: translateY(-2px);
  filter: brightness(1.08);
}

.submit:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

/* ================================================
   INFO + MAP
================================================ */

.info-grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.7fr);
  align-items: stretch;
  gap: 24px;
  margin-top: 28px;
}

.info-grid.no-map {
  grid-template-columns: minmax(0, 1fr);
}

.details {
  display: flex;
  flex-direction: column;
  padding: clamp(26px, 3vw, 38px);
  border-radius: 18px;
  background:
    radial-gradient(
      ellipse 60% 40% at 100% 0%,
      rgba(42, 169, 227, 0.18),
      transparent 60%
    ),
    linear-gradient(160deg, var(--navy) 0%, var(--navy-2) 100%);
  color: #fff;
  border: 1px solid rgba(125, 208, 243, 0.1);
}

.details h2 {
  color: #fff;
}

.detail,
.license {
  display: flex;
  gap: 16px;
  margin-top: 22px;
}

.detail {
  padding-top: 22px;
  border-top: 1px solid rgba(255, 255, 255, 0.12);
}

.detail-icon {
  display: grid;
  flex-shrink: 0;
  width: 44px;
  height: 44px;
  place-items: center;
  border-radius: 10px;
  background: rgba(42, 169, 227, 0.15);
  color: var(--blue-light);
  font-size: 18px;
}

.detail span:not(.detail-icon) {
  display: block;
  color: #a9bdc8;
  font-size: 12.5px;
}

.detail strong {
  display: block;
  margin-top: 4px;
  color: #fff;
  font-size: 14.5px;
  font-weight: 700;
  line-height: 1.7;
}

.commitment {
  margin-top: 26px;
  padding: 18px;
  border: 1px solid rgba(125, 208, 243, 0.25);
  border-radius: 12px;
  background: rgba(42, 169, 227, 0.08);
}

.commitment strong {
  display: block;
  color: #fff;
  font-size: 14px;
}

.commitment p {
  margin-top: 6px;
  color: #c3d3dc;
  font-size: 13px;
  line-height: 1.9;
}

.map-card {
  display: flex;
  flex-direction: column;
  overflow: hidden;
  border-radius: 18px;
  background: #fff;
  box-shadow:
    0 1px 2px rgba(15, 28, 36, 0.04),
    0 20px 50px -20px rgba(15, 28, 36, 0.12);
  border: 1px solid var(--line);
}

.map-head {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 16px;
  padding: 22px clamp(20px, 3vw, 32px);
}

.map-pin {
  display: grid;
  flex-shrink: 0;
  width: 50px;
  height: 50px;
  place-items: center;
  border-radius: 12px;
  background: linear-gradient(135deg, #e6f5fc, #cfeaf8);
  color: var(--blue-dark);
}

.map-pin i {
  font-size: 20px;
}

.map-info {
  flex: 1 1 220px;
  min-width: 0;
}

.map-info h2 {
  margin: 0;
  font-size: 16px;
  font-weight: 700;
}

.map-info p {
  color: var(--muted);
  font-size: 13px;
}

.directions {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  min-height: 46px;
  padding-inline: 22px;
  border-radius: 10px;
  background: var(--navy);
  color: #fff;
  font-size: 13.5px;
  font-weight: 700;
  text-decoration: none;
  transition:
    background-color 0.25s ease,
    transform 0.25s ease;
}

.directions:hover {
  background: var(--blue-dark);
  transform: translateY(-2px);
}

.map {
  display: block;
  width: 100%;
  flex: 1;
  min-height: 440px;
  border: 0;
}

/* ================================================
   MOTION-LED VISUAL REFINEMENTS
================================================ */

/* Hero: slow architectural atmosphere */
.hero-bg-image {
  transform: scale(1.04);
  animation: heroImageDrift 24s ease-in-out infinite alternate;
}

.hero-bg-grid {
  animation: gridDrift 32s linear infinite;
}

.hero-glow-a {
  animation: glowFloatA 13s ease-in-out infinite alternate;
}

.hero-glow-b {
  animation: glowFloatB 16s ease-in-out infinite alternate;
}

.kicker-dot {
  animation: kickerPulse 2.4s ease-in-out infinite;
}

.hero-title-em::after {
  transform-origin: right center;
  animation: titleRuleReveal 1.2s 0.8s both cubic-bezier(0.22, 1, 0.36, 1);
}

@keyframes heroImageDrift {
  from { transform: scale(1.04) translate3d(0, 0, 0); }
  to { transform: scale(1.12) translate3d(-1.2%, 1%, 0); }
}

@keyframes gridDrift {
  from { background-position: 0 0; }
  to { background-position: 64px 64px; }
}

@keyframes glowFloatA {
  from { transform: translate3d(0, 0, 0); }
  to { transform: translate3d(35px, 28px, 0); }
}

@keyframes glowFloatB {
  from { transform: translate3d(0, 0, 0) scale(0.94); }
  to { transform: translate3d(-28px, -24px, 0) scale(1.08); }
}

@keyframes kickerPulse {
  0%, 100% { box-shadow: 0 0 0 0 rgba(42, 169, 227, 0.3); }
  50% { box-shadow: 0 0 0 6px rgba(42, 169, 227, 0); }
}

@keyframes titleRuleReveal {
  from { transform: scaleX(0); opacity: 0; }
  to { transform: scaleX(1); opacity: 0.7; }
}

/* Refined section spacing and visual hierarchy */
.contact-page .channels {
  gap: clamp(12px, 1.5vw, 20px);
}

.channel {
  min-height: 112px;
  border-color: rgba(15, 28, 36, 0.055);
  isolation: isolate;
}

.channel::before {
  position: absolute;
  z-index: 0;
  inset: auto 0 0;
  height: 3px;
  background: linear-gradient(90deg, transparent, var(--blue), transparent);
  content: "";
  transform: scaleX(0);
  transform-origin: center;
  transition: transform 0.4s ease;
}

.channel:hover::before {
  transform: scaleX(1);
}

.channel-icon,
.channel-body,
.channel-arrow {
  position: relative;
  z-index: 1;
}

.channel-label {
  margin-bottom: 3px;
  letter-spacing: 0.015em;
}

.form-card {
  position: relative;
  overflow: hidden;
  border-radius: 22px;
}

.form-card::before {
  position: absolute;
  top: 0;
  inset-inline: 0;
  height: 4px;
  background: linear-gradient(90deg, transparent, var(--blue), var(--blue-light), transparent);
  content: "";
}

.form-card header {
  max-width: 760px;
}

.form-card header h2 {
  margin-top: 12px;
  font-size: clamp(24px, 2.7vw, 34px);
  letter-spacing: -0.025em;
}

.form-card header > p:not(.section-kicker) {
  max-width: 62ch;
  line-height: 2;
}

.form {
  gap: 23px;
}

.form-row {
  gap: 22px;
}

.form :deep(input),
.form :deep(textarea) {
  border-radius: 12px;
  background: #f7f9fa;
}

.form :deep(input:hover),
.form :deep(textarea:hover) {
  border-color: #b8d9e9;
}

.form :deep(input:focus),
.form :deep(textarea:focus) {
  transform: translateY(-1px);
  box-shadow:
    0 0 0 4px rgba(42, 169, 227, 0.12),
    0 8px 20px rgba(15, 28, 36, 0.045);
}

.submit {
  min-height: 60px;
  border-radius: 12px;
  background-size: 160% 160%;
  background-position: 0% 50%;
  box-shadow: 0 10px 24px rgba(11, 101, 144, 0.16);
  transition:
    box-shadow 0.3s ease,
    transform 0.3s ease,
    filter 0.3s ease,
    background-position 0.5s ease;
}

.submit:hover:not(:disabled) {
  background-position: 100% 50%;
}

/* Information panel */
.details {
  position: relative;
  overflow: hidden;
  isolation: isolate;
}

.details::after {
  position: absolute;
  z-index: -1;
  left: -90px;
  bottom: -110px;
  width: 260px;
  height: 260px;
  border: 1px solid rgba(125, 208, 243, 0.13);
  border-radius: 50%;
  box-shadow:
    0 0 0 25px rgba(125, 208, 243, 0.025),
    0 0 0 55px rgba(125, 208, 243, 0.02);
  content: "";
  pointer-events: none;
}

.detail {
  transition: border-color 0.3s ease;
}

.detail:hover {
  border-color: rgba(125, 208, 243, 0.35);
}

.detail-icon {
  transition:
    transform 0.35s ease,
    background-color 0.35s ease;
}

.detail:hover .detail-icon {
  transform: translateY(-3px);
  background: rgba(42, 169, 227, 0.24);
}

.commitment {
  transition:
    transform 0.35s ease,
    border-color 0.35s ease,
    background-color 0.35s ease;
}

.commitment:hover {
  transform: translateY(-3px);
  border-color: rgba(125, 208, 243, 0.42);
  background: rgba(42, 169, 227, 0.12);
}

/* Map */
.map-card {
  min-height: 100%;
  transition:
    box-shadow 0.35s ease,
    border-color 0.35s ease;
}

.map-card:hover {
  border-color: rgba(42, 169, 227, 0.25);
  box-shadow: 0 24px 58px -22px rgba(15, 28, 36, 0.2);
}

.map-head {
  position: relative;
  z-index: 1;
  border-bottom: 1px solid #edf1f3;
}

.directions {
  box-shadow: 0 8px 18px rgba(15, 28, 36, 0.12);
}

.directions:hover {
  box-shadow: 0 12px 24px rgba(11, 101, 144, 0.2);
}

/* Selection and keyboard accessibility */
.contact-page ::selection {
  background: rgba(42, 169, 227, 0.22);
  color: var(--navy);
}

@media (prefers-reduced-motion: reduce) {
  .hero-bg-image,
  .hero-bg-grid,
  .hero-glow-a,
  .hero-glow-b,
  .kicker-dot,
  .hero-title-em::after {
    animation: none !important;
  }
}

/* ================================================
   RESPONSIVE
================================================ */

@media (max-width: 992px) {
  .info-grid {
    grid-template-columns: minmax(0, 1fr);
  }

  .hero-stats {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }

  .hero-copy {
    max-width: 100%;
  }
}

@media (max-width: 640px) {
  .contact-page .channels {
    gap: 12px;
  }

  .channel {
    min-height: 92px;
    padding: 17px 18px;
    border-radius: 13px;
  }

  .channel-icon {
    width: 46px;
    height: 46px;
    font-size: 19px;
  }

  .form-card {
    border-radius: 16px;
  }

  .form {
    gap: 18px;
  }

  .hero {
    min-height: 0;
    padding-block: 72px 110px;
  }

  .hero-copy {
    max-width: 100%;
  }

  .contact-page h1.hero-title {
    font-size: clamp(34px, 9.5vw, 48px);
  }

  .hero-stats {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    row-gap: 22px;
  }

  .hero-stats li:nth-child(3) {
    border-inline-start: 0;
    padding-inline-start: 0;
  }

  .hero-cta .btn {
    width: 100%;
  }

  .contact-page .channels {
    margin-top: -48px;
  }

  .map {
    min-height: 340px;
  }

  .directions {
    width: 100%;
  }

  .form-row {
    grid-template-columns: minmax(0, 1fr);
  }

  .hero-scroll {
    display: none;
  }
}

/* ================================================
   ACCESSIBILITY
================================================ */

@media (prefers-reduced-motion: reduce) {
  .contact-page *,
  .contact-page *::before,
  .contact-page *::after {
    transition-duration: 0.01ms !important;
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
  }

  .channel:hover,
  .submit:hover:not(:disabled),
  .directions:hover,
  .btn:hover {
    transform: none !important;
  }

  .hero-scroll-line::after {
    display: none;
  }
}
</style>