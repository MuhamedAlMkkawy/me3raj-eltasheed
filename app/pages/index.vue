
<template>
  <main ref="pageRoot" class="homepage-view" dir="rtl">

    <!-- HERO -->
    <section ref="heroSection" class="hero section-bleed" data-section="hero">
      <div class="hero-image" :style="{ backgroundImage: `url('${heroImage}')` }"></div>
      <div class="hero-overlay"></div>

      <div class="three-background" aria-hidden="true">
        <canvas ref="threeCanvas"></canvas>
      </div>

      <div class="hero-grid-overlay"></div>

      <div class="hero-content section-container">
        <div class="hero-copy">
          <div class="hero-badge gsap-hero">
            <i class="pi pi-verified"></i>
            <span>{{ homepage?.heroBadge || 'ريادة في المقاولات والبناء في المملكة العربية السعودية' }}</span>
          </div>

          <h1 class="hero-title gsap-hero">
            {{ homepage?.heroTitle || 'نبني مستقبلاً مستداماً' }}
            <span>{{ homepage?.heroHighlight || 'بإتقان هندسي رفيع' }}</span>
          </h1>

          <p class="hero-description gsap-hero">
            {{ homepage?.heroSubtitle || 'شركة معراج التشييد تقدم حلولاً إنشائية ومعمارية متكاملة ترتقي بالمشاريع السكنية والتجارية والصناعية وفق كود البناء السعودي وأعلى معايير الجودة العالمية.' }}
          </p>

          <div class="hero-actions gsap-hero">
            <NuxtLink :to="homepage?.heroCtaLink || '/projects'" class="button-primary">
              <span>{{ homepage?.heroCtaText || 'استكشف مشاريعنا' }}</span>
              <i class="pi pi-arrow-left"></i>
            </NuxtLink>

            <NuxtLink :to="homepage?.heroSecondaryCtaLink || '/contact'" class="button-secondary">
              <i class="pi pi-send"></i>
              <span>{{ homepage?.heroSecondaryCtaText || 'طلب عرض سعر' }}</span>
            </NuxtLink>
          </div>
        </div>

        <div class="hero-bottom gsap-hero">
          <div class="hero-caption">
            <span class="caption-line"></span>
            <span>الهندسة التي تصنع الفرق</span>
          </div>

          <div class="hero-stats">
            <div
              v-for="st in (homepage?.stats || defaultStats)"
              :key="st.id"
              class="hero-stat"
            >
              <strong>{{ st.number }}<span>{{ st.suffix || '+' }}</span></strong>
              <small>{{ st.label }}</small>
            </div>
          </div>
        </div>
      </div>

      <div class="hero-scroll-indicator">
        <span>اكتشف المزيد</span>
        <i class="pi pi-arrow-down"></i>
      </div>

      <div class="hero-bottom-line"></div>
    </section>

    <!-- ABOUT -->
    <section class="section-bleed about-section section-reveal" data-section="about">
      <div class="section-container">
        <div class="about-layout">
          <div class="about-content">
            <div class="section-eyebrow" data-reveal>
              <span></span>
              {{ homepage?.aboutBadge || 'من نحن' }}
            </div>

            <h2 class="section-title" data-reveal>
              {{ homepage?.aboutTitle || 'شريكك الهندسي الموثوق لتحويل الرؤى إلى منجزات شامخة' }}
            </h2>

            <p class="section-description" data-reveal>
              {{ homepage?.aboutDescription || 'تأسست شركة معراج التشييد للمقاولات العامة ككيان وطني سعودي متخصص في تنفيذ أضخم المشاريع الإنشائية والتطويرية. نجمع بين الكفاءة الهندسية المتقدمة والتنفيذ الاحترافي الملتزم بالجداول الزمنية والميزانيات المحددة.' }}
            </p>

            <div class="about-highlights" data-stagger>
              <div v-for="h in highlights" :key="h.text" class="highlight-item">
                <span class="highlight-icon">
                  <i :class="h.icon"></i>
                </span>
                <span>{{ h.text }}</span>
              </div>
            </div>

            <NuxtLink to="/about" class="text-link" data-reveal>
              <span>اكتشف المزيد عن الشركة</span>
              <i class="pi pi-arrow-left"></i>
            </NuxtLink>
          </div>

          <div class="about-visual" data-reveal>
            <div class="about-image-frame">
              <img
                :src="homepage?.aboutImage1 || 'https://images.unsplash.com/photo-1541888946425-d0fbb1861593?auto=format&fit=crop&w=1000&q=85'"
                alt="مشروع إنشائي لشركة معراج التشييد"
                loading="lazy"
                @error="onImgError"
              />

              <div class="image-corner-label">
                <span>01</span>
                <span>ENGINEERING EXCELLENCE</span>
              </div>
            </div>

            <div class="experience-card">
              <strong>{{ homepage?.aboutYearsExperience || 15 }}+</strong>
              <span>عاماً من الخبرة<br />في التشييد والبناء</span>
            </div>

            <div class="about-vertical-label">MERAAJ AL-TASHEED</div>
          </div>
        </div>
      </div>
    </section>

    <!-- SERVICES -->
    <section class="section-bleed services-section section-reveal" data-section="services">
      <div class="section-container">
        <div class="section-heading">
          <div>
            <div class="section-eyebrow" data-reveal>
              <span></span>
              خدماتنا
            </div>
            <h2 class="section-title" data-reveal>
              حلول هندسية متكاملة<br />لمشاريع تدوم
            </h2>
          </div>

          <p class="section-description heading-description" data-reveal>
            نقدم خدمات إنشائية متخصصة تجمع بين الخبرة الهندسية ودقة التنفيذ، لتلبية متطلبات المشاريع بمختلف أحجامها وطبيعتها.
          </p>
        </div>

        <div class="services-grid" data-stagger>
          <article
            v-for="(srv, i) in services"
            :key="srv.id"
            class="service-card"
          >
            <div class="service-top">
              <span class="service-number">{{ String(i + 1).padStart(2, '0') }}</span>
              <span class="service-icon">
                <i :class="srv.icon || 'pi pi-building'"></i>
              </span>
            </div>

            <div class="service-content">
              <h3>{{ srv.title }}</h3>
              <p>{{ srv.shortDescription }}</p>

              <ul v-if="srv.features?.length" class="service-features">
                <li v-for="(feat, index) in srv.features.slice(0, 3)" :key="index">
                  <i class="pi pi-check"></i>
                  {{ feat }}
                </li>
              </ul>
            </div>

            <NuxtLink :to="`/services/${srv.slug}`" class="service-link">
              <span>اكتشف الخدمة</span>
              <i class="pi pi-arrow-left"></i>
            </NuxtLink>
          </article>
        </div>

        <div class="section-footer-link" data-reveal>
          <NuxtLink to="/services" class="button-outline">
            استعرض جميع الخدمات
            <i class="pi pi-arrow-left"></i>
          </NuxtLink>
        </div>
      </div>
    </section>

    <!-- PROJECTS -->
    <section class="section-bleed projects-section section-reveal" data-section="projects">
      <div class="section-container">
        <div class="section-heading projects-heading">
          <div>
            <div class="section-eyebrow" data-reveal>
              <span></span>
              أعمالنا ومشاريعنا
            </div>
            <h2 class="section-title" data-reveal>
              إنجازات تعكس<br />قوة التنفيذ
            </h2>
          </div>

          <div class="projects-heading-side" data-reveal>
            <p class="section-description">
              نستعرض مجموعة من مشاريعنا التي تعكس التزامنا بمعايير الجودة والدقة في مختلف مراحل التنفيذ.
            </p>
            <NuxtLink to="/projects" class="text-link">
              <span>جميع المشاريع</span>
              <i class="pi pi-arrow-left"></i>
            </NuxtLink>
          </div>
        </div>

        <div v-if="featuredProjects.length" class="projects-grid" data-stagger>
          <article
            v-for="(prj, index) in featuredProjects"
            :key="prj.id"
            class="project-card"
          >
            <NuxtLink :to="`/projects/${prj.id}`" class="project-image">
              <img
                :src="prj.coverImage || '/logo.png'"
                :alt="prj.title"
                loading="lazy"
                @error="onImgError"
              />

              <div class="project-image-overlay"></div>

              <span class="project-index">0{{ index + 1 }}</span>
              <span class="project-category">{{ prj.category }}</span>

              <span
                class="project-status"
                :class="prj.status === 'completed' ? 'completed' : 'ongoing'"
              >
                {{ prj.status === 'completed' ? 'مكتمل' : 'قيد التنفيذ' }}
              </span>

              <span class="project-open">
                <i class="pi pi-arrow-up-left"></i>
              </span>
            </NuxtLink>

            <div class="project-info">
              <div class="project-meta">
                <span><i class="pi pi-map-marker"></i>{{ prj.location }}</span>
                <span>{{ prj.year }}</span>
              </div>

              <h3>{{ prj.title }}</h3>
              <p>{{ prj.description }}</p>

              <div class="project-footer">
                <span>{{ prj.area ? `المساحة: ${prj.area}` : prj.client }}</span>
                <NuxtLink :to="`/projects/${prj.id}`">
                  التفاصيل
                  <i class="pi pi-arrow-left"></i>
                </NuxtLink>
              </div>
            </div>
          </article>
        </div>

        <div v-else class="empty-projects">
          <i class="pi pi-building"></i>
          <p>نعمل على إضافة مشاريعنا قريباً.</p>
        </div>
      </div>
    </section>

    <!-- WHY US -->
    <section class="section-bleed why-section section-reveal" data-section="why">
      <div class="why-pattern"></div>
      <div class="why-glow"></div>

      <div class="section-container">
        <div class="why-heading">
          <div class="section-eyebrow light" data-reveal>
            <span></span>
            لماذا معراج التشييد؟
          </div>

          <h2 class="section-title light-title" data-reveal>
            شريك يعتمد عليه<br />
            في كل مرحلة من مشروعك
          </h2>

          <p data-reveal>
            نؤمن أن نجاح المشروع يبدأ من التخطيط الصحيح، ويكتمل بجودة التنفيذ والالتزام.
          </p>
        </div>

        <div class="why-grid" data-stagger>
          <article
            v-for="(item, index) in (homepage?.whyUs || defaultWhyUs)"
            :key="item.id"
            class="why-card"
          >
            <div class="why-card-top">
              <span class="why-icon"><i :class="item.icon || 'pi pi-check'"></i></span>
              <span class="why-number">0{{ index + 1 }}</span>
            </div>

            <h3>{{ item.title }}</h3>
            <p>{{ item.description }}</p>
          </article>
        </div>
      </div>
    </section>

    <!-- PROCESS -->
    <section class="section-bleed process-section section-reveal" data-section="process">
      <div class="section-container">
        <div class="section-heading process-heading">
          <div>
            <div class="section-eyebrow" data-reveal>
              <span></span>
              منهجية العمل
            </div>
            <h2 class="section-title" data-reveal>
              من الفكرة إلى<br />التسليم النهائي
            </h2>
          </div>

          <p class="section-description heading-description" data-reveal>
            نعتمد منهجية واضحة ومنظمة تضمن إدارة كل مرحلة بكفاءة، مع متابعة دقيقة للجودة والوقت والتكلفة.
          </p>
        </div>

        <div class="process-grid" data-stagger>
          <div
            v-for="proc in (homepage?.process || defaultProcess)"
            :key="proc.step"
            class="process-card"
          >
            <div class="process-number">0{{ proc.step }}</div>
            <div class="process-card-line"></div>
            <h3>{{ proc.title }}</h3>
            <p>{{ proc.description }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- TESTIMONIALS -->
    <section class="section-bleed testimonials-section section-reveal" data-section="testimonials">
      <div class="section-container">
        <div class="testimonials-heading">
          <div class="section-eyebrow" data-reveal>
            <span></span>
            آراء عملائنا
          </div>

          <h2 class="section-title" data-reveal>
            الثقة أساس<br />كل شراكة ناجحة
          </h2>

          <p class="section-description" data-reveal>
            نفخر بثقة عملائنا وشركائنا، ونسعى دائماً لتقديم تجربة تتجاوز التوقعات.
          </p>
        </div>

        <div class="testimonials-grid" data-stagger>
          <article
            v-for="test in (homepage?.testimonials || defaultTestimonials)"
            :key="test.id"
            class="testimonial-card"
          >
            <div class="testimonial-top">
              <i class="pi pi-quote-right"></i>
              <div class="testimonial-rating">
                <i v-for="s in test.rating" :key="s" class="pi pi-star-fill"></i>
              </div>
            </div>

            <p class="testimonial-content">"{{ test.content }}"</p>

            <div class="testimonial-author">
              <div class="author-avatar">{{ test.clientName?.[0] || 'ع' }}</div>
              <div>
                <strong>{{ test.clientName }}</strong>
                <span>{{ test.role }} - {{ test.company }}</span>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>

    <!-- CTA -->
    <section class="section-bleed cta-section section-reveal" data-section="cta">
      <div class="cta-background" :style="{ backgroundImage: `url('${heroImage}')` }"></div>
      <div class="cta-overlay"></div>
      <div class="cta-grid-pattern"></div>

      <div class="cta-content">
        <div class="section-eyebrow light" data-reveal>
          <span></span>
          لنبدأ العمل معاً
        </div>

        <h2 data-reveal>
          {{ homepage?.ctaTitle || 'جاهز للبدء في تشييد مشروعك القادم؟' }}
        </h2>

        <p data-reveal>
          {{ homepage?.ctaSubtitle || 'تواصل مع مستشارينا الهندسيين اليوم للحصول على دراسة فنية وعرض سعر مخصص لمشروعك.' }}
        </p>

        <NuxtLink :to="homepage?.ctaButtonLink || '/contact'" class="button-primary" data-reveal>
          <span>{{ homepage?.ctaButtonText || 'تواصل معنا الآن' }}</span>
          <i class="pi pi-arrow-left"></i>
        </NuxtLink>
      </div>

      <div class="cta-bottom-label">
        <span>MERAAJ AL-TASHEED</span>
        <span>ENGINEERING & CONSTRUCTION</span>
      </div>
    </section>
  </main>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onBeforeUnmount, nextTick } from "vue";
import * as THREE from "three";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { useApiMethods } from "~/composables/useApiMethods";
import { API_ENDPOINTS } from "~/config/endpoints";
import type { HomepageContent, Service, Project } from "~/types";

definePageMeta({ key: (r) => r.fullPath });

gsap.registerPlugin(ScrollTrigger);

const { getMethod } = useApiMethods();
const { onImgError } = useImageFallback();

const pageRoot = ref<HTMLElement | null>(null);
const heroSection = ref<HTMLElement | null>(null);
const threeCanvas = ref<HTMLCanvasElement | null>(null);

const homepage = ref<HomepageContent | null>(null);
const services = ref<Service[]>([]);
const projects = ref<Project[]>([]);
const reducedMotion = ref(false);

const DEFAULT_HERO =
  "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1920&q=85";

const heroImage = computed(
  () => homepage.value?.heroBackgroundImage || DEFAULT_HERO
);

const highlights = [
  { icon: "pi pi-check-circle", text: "مطابقة كود البناء السعودي" },
  { icon: "pi pi-shield", text: "ضمانات شاملة على الهيكل" },
  { icon: "pi pi-clock", text: "التزام دقيق بالجدول الزمني" },
  { icon: "pi pi-users", text: "كوادر هندسية وإشراف ميداني" },
];

const defaultStats = [
  { id: "1", number: 140, suffix: "+", label: "مشروع منجز بنجاح" },
  { id: "2", number: 15, suffix: "+", label: "عاماً من الخبرة" },
  { id: "3", number: 450, suffix: "+", label: "مهندس وفني متخصص" },
  { id: "4", number: 99, suffix: "%", label: "نسبة رضا عملائنا" },
];

const defaultWhyUs = [
  {
    id: "1",
    title: "الالتزام الدقيق بالمواعيد",
    description: "ندير مشاريعنا بجداول زمنية صارمة تضمن التسليم في الموعد.",
    icon: "pi pi-clock",
  },
  {
    id: "2",
    title: "أعلى معايير الجودة والسلامة",
    description: "نطبق كود البناء السعودي ومعايير ISO في إدارة الجودة والسلامة.",
    icon: "pi pi-shield",
  },
  {
    id: "3",
    title: "كوادر هندسية نخبوية",
    description: "فريق من المهندسين ذوي التجربة الميدانية الواسعة في مشاريع كبرى.",
    icon: "pi pi-verified",
  },
  {
    id: "4",
    title: "عقود واضحة وضمانات معتمدة",
    description: "شفافية كاملة في التسعير مع تقديم ضمانات رسمية معتمدة.",
    icon: "pi pi-file",
  },
];

const defaultProcess = [
  {
    step: 1,
    title: "الدراسة والاستشارة",
    description: "تحليل المخططات الهندسية وتحديد المتطلبات الفنية بدقة.",
  },
  {
    step: 2,
    title: "التخطيط والميزانية",
    description: "إعداد الجدول الزمني المفصل وتحديد التكلفة الإجمالية بشفافية.",
  },
  {
    step: 3,
    title: "التنفيذ والإشراف",
    description: "بدء الأعمال الإنشائية مع إشراف هندسي يومي وتقارير دورية.",
  },
  {
    step: 4,
    title: "التسليم والضمان",
    description: "فحص الجودة النهائي وتقديم شهادات الضمان المعتمدة.",
  },
];

const defaultTestimonials = [
  {
    id: "1",
    clientName: "م. فهد بن عبدالعزيز العتيبي",
    role: "الرئيس التنفيذي",
    company: "شركة الاستثمار العقاري المتقدمة",
    content:
      "تعاملنا مع شركة معراج التشييد في مشروع مجمع واحة الأعمال، وكان الالتزام بالمعايير الفنية وسرعة الإنجاز نموذجاً يحتذى به.",
    rating: 5,
  },
  {
    id: "2",
    clientName: "أ. سلطان الشمري",
    role: "مدير المشاريع",
    company: "مجموعة المطورين المتحدة",
    content:
      "دقة التنفيذ والاهتمام بأدق التفاصيل المعمارية والإنشائية في مشروع الفلل السكنية جعلت معراج التشييد شريكنا الاستراتيجي الدائم.",
    rating: 5,
  },
];

const featuredProjects = computed(() => {
  const featured = projects.value.filter((project) => project.featured);

  return featured.length
    ? featured.slice(0, 3)
    : projects.value.slice(0, 3);
});

/* =========================================================
   API
========================================================= */

const loadHomepageData = async () => {
  try {
    const [homeRes, srvRes, prjRes] = await Promise.all([
      getMethod(API_ENDPOINTS.PUBLIC.HOMEPAGE),
      getMethod(API_ENDPOINTS.PUBLIC.SERVICES),
      getMethod(API_ENDPOINTS.PUBLIC.PROJECTS),
    ]);

    if (homeRes?.data) homepage.value = homeRes.data;
    if (srvRes?.data) services.value = srvRes.data;
    if (prjRes?.data) projects.value = prjRes.data;
  } catch (error) {
    console.error("Failed to load homepage data:", error);
  }
};

/* =========================================================
   THREE.JS
========================================================= */

let renderer: THREE.WebGLRenderer | null = null;
let scene: THREE.Scene | null = null;
let camera: THREE.PerspectiveCamera | null = null;
let architectureGroup: THREE.Group | null = null;
let particlePoints: THREE.Points | null = null;

let animationFrame = 0;
let resizeObserver: ResizeObserver | null = null;
let visibilityObserver: IntersectionObserver | null = null;
let threeCleanup: (() => void) | null = null;

let threeVisible = true;
let pointerX = 0;
let pointerY = 0;
let targetPointerX = 0;
let targetPointerY = 0;

const destroyThreeScene = () => {
  cancelAnimationFrame(animationFrame);

  resizeObserver?.disconnect();
  visibilityObserver?.disconnect();
  threeCleanup?.();

  resizeObserver = null;
  visibilityObserver = null;
  threeCleanup = null;

  if (scene) {
    scene.traverse((object) => {
      const item = object as THREE.Object3D & {
        geometry?: THREE.BufferGeometry;
        material?: THREE.Material | THREE.Material[];
      };

      item.geometry?.dispose();

      if (Array.isArray(item.material)) {
        item.material.forEach((material) => material.dispose());
      } else {
        item.material?.dispose();
      }
    });

    scene.clear();
  }

  renderer?.dispose();
  renderer = null;
  scene = null;
  camera = null;
  architectureGroup = null;
  particlePoints = null;
};

const createThreeScene = () => {
  const canvas = threeCanvas.value;
  const container = heroSection.value;

  if (!canvas || !container || reducedMotion.value) return;

  try {
    scene = new THREE.Scene();

    camera = new THREE.PerspectiveCamera(
      42,
      container.clientWidth / Math.max(container.clientHeight, 1),
      0.1,
      100
    );

    camera.position.set(0, 0, 14);

    renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: false,
      powerPreference: "low-power",
    });

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setSize(container.clientWidth, container.clientHeight, false);
    renderer.setClearColor(0x000000, 0);

    architectureGroup = new THREE.Group();
    scene.add(architectureGroup);

    const buildingMaterial = new THREE.MeshBasicMaterial({
      color: 0x55bce9,
      wireframe: true,
      transparent: true,
      opacity: 0.2,
    });

    const buildings = [
      { x: -5.2, y: -0.5, z: -1.5, w: 1.8, h: 5.5, d: 1.8 },
      { x: -2.8, y: -1.1, z: -2, w: 2.1, h: 3.8, d: 1.6 },
      { x: 4.3, y: -0.8, z: -1.8, w: 2.2, h: 4.8, d: 2 },
      { x: 6.7, y: -1.2, z: -2.5, w: 1.7, h: 3.5, d: 1.7 },
    ];

    buildings.forEach((item) => {
      const geometry = new THREE.BoxGeometry(item.w, item.h, item.d);
      const building = new THREE.Mesh(geometry, buildingMaterial);

      building.position.set(item.x, item.y, item.z);
      architectureGroup?.add(building);
    });

    const gridPoints: THREE.Vector3[] = [];

    for (let x = -10; x <= 10; x += 1.5) {
      gridPoints.push(
        new THREE.Vector3(x, -3.4, -3),
        new THREE.Vector3(x, 3.8, -3)
      );
    }

    for (let y = -3; y <= 4; y += 1.5) {
      gridPoints.push(
        new THREE.Vector3(-10, y, -3),
        new THREE.Vector3(10, y, -3)
      );
    }

    const gridGeometry = new THREE.BufferGeometry().setFromPoints(gridPoints);
    const gridMaterial = new THREE.LineBasicMaterial({
      color: 0x2aa9e3,
      transparent: true,
      opacity: 0.13,
    });

    architectureGroup.add(
      new THREE.LineSegments(gridGeometry, gridMaterial)
    );

    const particleCount = 130;
    const positions = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 22;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 12;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 8;
    }

    const particleGeometry = new THREE.BufferGeometry();
    particleGeometry.setAttribute(
      "position",
      new THREE.BufferAttribute(positions, 3)
    );

    const particleMaterial = new THREE.PointsMaterial({
      color: 0x78c9ed,
      size: 0.035,
      transparent: true,
      opacity: 0.45,
      sizeAttenuation: true,
    });

    particlePoints = new THREE.Points(particleGeometry, particleMaterial);
    scene.add(particlePoints);

    const resize = () => {
      if (!renderer || !camera || !container) return;

      const width = container.clientWidth;
      const height = container.clientHeight;

      if (!width || !height) return;

      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height, false);
    };

    const onPointerMove = (event: PointerEvent) => {
      const rect = container.getBoundingClientRect();

      targetPointerX = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
      targetPointerY = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
    };

    const onPointerLeave = () => {
      targetPointerX = 0;
      targetPointerY = 0;
    };

    const onContextLost = (event: Event) => {
      event.preventDefault();
      cancelAnimationFrame(animationFrame);
    };

    container.addEventListener("pointermove", onPointerMove, {
      passive: true,
    });
    container.addEventListener("pointerleave", onPointerLeave);
    canvas.addEventListener("webglcontextlost", onContextLost);

    threeCleanup = () => {
      container.removeEventListener("pointermove", onPointerMove);
      container.removeEventListener("pointerleave", onPointerLeave);
      canvas.removeEventListener("webglcontextlost", onContextLost);
    };

    resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(container);

    visibilityObserver = new IntersectionObserver(([entry]) => {
      threeVisible = entry.isIntersecting;
    }, { threshold: 0.01 });

    visibilityObserver.observe(container);

    const clock = new THREE.Clock();

    const animate = () => {
      if (!renderer || !scene || !camera) return;

      animationFrame = requestAnimationFrame(animate);

      if (!threeVisible || document.hidden) return;

      const elapsed = clock.getElapsedTime();

      pointerX += (targetPointerX - pointerX) * 0.025;
      pointerY += (targetPointerY - pointerY) * 0.025;

      if (architectureGroup) {
        architectureGroup.rotation.y =
          Math.sin(elapsed * 0.12) * 0.025 + pointerX * 0.025;

        architectureGroup.rotation.x = pointerY * 0.018;
      }

      if (particlePoints) {
        particlePoints.rotation.y = elapsed * 0.006;
        particlePoints.rotation.x = Math.sin(elapsed * 0.1) * 0.02;
      }

      camera.position.x += (pointerX * 0.2 - camera.position.x) * 0.015;
      camera.position.y += (-pointerY * 0.12 - camera.position.y) * 0.015;
      camera.lookAt(0, 0, 0);

      renderer.render(scene, camera);
    };

    resize();
    animate();
  } catch (error) {
    console.warn("Three.js scene could not be initialized:", error);
    destroyThreeScene();
  }
};

/* =========================================================
   GSAP — SECTION TRANSITIONS
========================================================= */

let animationContext: gsap.Context | null = null;

const initAnimations = () => {
  const root = pageRoot.value;

  if (!root || reducedMotion.value) return;

  animationContext = gsap.context(() => {
    // HERO INTRO
    const heroTimeline = gsap.timeline({
      defaults: { ease: "power3.out" },
    });

    heroTimeline
      .from(".hero-badge", {
        y: 24,
        opacity: 0,
        duration: 0.7,
      })
      .from(".hero-title", {
        y: 45,
        opacity: 0,
        duration: 0.9,
      }, "-=0.4")
      .from(".hero-description", {
        y: 24,
        opacity: 0,
        duration: 0.7,
      }, "-=0.5")
      .from(".hero-actions", {
        y: 20,
        opacity: 0,
        duration: 0.65,
      }, "-=0.4")
      .from(".hero-bottom", {
        y: 20,
        opacity: 0,
        duration: 0.65,
      }, "-=0.25");

    // SECTION CONTENT REVEAL
    root.querySelectorAll<HTMLElement>(".section-reveal").forEach((section) => {
      const revealItems = section.querySelectorAll<HTMLElement>("[data-reveal]");

      if (revealItems.length) {
        gsap.from(revealItems, {
          y: 34,
          opacity: 0,
          duration: 0.8,
          stagger: 0.12,
          ease: "power3.out",
          clearProps: "all",
          scrollTrigger: {
            trigger: section,
            start: "top 78%",
            once: true,
          },
        });
      }

      // Cards enter in sequence
      const cardGroups = section.querySelectorAll<HTMLElement>("[data-stagger]");

      cardGroups.forEach((group) => {
        const cards = Array.from(group.children);

        if (!cards.length) return;

        gsap.from(cards, {
          y: 42,
          opacity: 0,
          duration: 0.75,
          stagger: 0.12,
          ease: "power3.out",
          clearProps: "all",
          scrollTrigger: {
            trigger: group,
            start: "top 84%",
            once: true,
          },
        });
      });
    });

    // ABOUT IMAGE REVEAL
    const aboutImage = root.querySelector(".about-image-frame");

    if (aboutImage) {
      gsap.from(aboutImage, {
        clipPath: "inset(0 0 100% 0)",
        duration: 1.25,
        ease: "power4.inOut",
        scrollTrigger: {
          trigger: aboutImage,
          start: "top 80%",
          once: true,
        },
      });
    }

    // IMAGE PARALLAX
    const aboutImageElement = root.querySelector(".about-image-frame img");

    if (aboutImageElement) {
      gsap.to(aboutImageElement, {
        yPercent: -5,
        ease: "none",
        scrollTrigger: {
          trigger: ".about-section",
          start: "top bottom",
          end: "bottom top",
          scrub: 1,
        },
      });
    }

    // HERO BACKGROUND PARALLAX
    gsap.to(".hero-image", {
      yPercent: 12,
      ease: "none",
      scrollTrigger: {
        trigger: ".hero",
        start: "top top",
        end: "bottom top",
        scrub: 1,
      },
    });

    // CTA CONTENT
    const ctaContent = root.querySelector(".cta-content");

    if (ctaContent) {
      gsap.from(ctaContent.children, {
        y: 28,
        opacity: 0,
        stagger: 0.13,
        duration: 0.8,
        ease: "power3.out",
        clearProps: "all",
        scrollTrigger: {
          trigger: ".cta-section",
          start: "top 76%",
          once: true,
        },
      });
    }

    // Subtle section background transition indicator
    root.querySelectorAll<HTMLElement>(".section-reveal").forEach((section) => {
      const line = section.querySelector<HTMLElement>(".section-eyebrow > span");

      if (!line) return;

      gsap.fromTo(
        line,
        { scaleX: 0, transformOrigin: "right center" },
        {
          scaleX: 1,
          duration: 0.7,
          ease: "power2.out",
          scrollTrigger: {
            trigger: section,
            start: "top 78%",
            once: true,
          },
        }
      );
    });

    // Scroll-linked subtle movement for dark sections
    root.querySelectorAll<HTMLElement>(".why-pattern, .cta-grid-pattern").forEach((pattern) => {
      gsap.to(pattern, {
        yPercent: 12,
        ease: "none",
        scrollTrigger: {
          trigger: pattern.parentElement,
          start: "top bottom",
          end: "bottom top",
          scrub: 1,
        },
      });
    });
  }, root);

  requestAnimationFrame(() => ScrollTrigger.refresh());
};

const destroyAnimations = () => {
  animationContext?.revert();
  animationContext = null;
};

/* =========================================================
   LIFECYCLE
========================================================= */

onMounted(async () => {
  reducedMotion.value = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  await loadHomepageData();
  await nextTick();

  if (!reducedMotion.value) {
    createThreeScene();
    initAnimations();
  }
});

onBeforeUnmount(() => {
  destroyAnimations();
  destroyThreeScene();
});
</script>

<style scoped>
/* =========================================================
   DESIGN SYSTEM
========================================================= */

.homepage-view {
  --dark: #1f2a30;
  --dark-soft: #29363d;
  --dark-light: #34434b;
  --blue: #2aa9e3;
  --blue-light: #83d0f0;
  --blue-dark: #0f6f9e;
  --white: #ffffff;
  --surface: #f5f6f4;
  --surface-dark: #e9ece9;
  --concrete: #e7e9e6;
  --border: #dce2df;
  --text: #26343a;
  --muted: #718087;

  position: relative;
  display: flow-root;
  width: 100%;
  max-width: 100%;
  min-width: 0;
  overflow-x: clip;
  isolation: isolate;
  background: var(--white);
  color: var(--text);
  font-family: "IBM Plex Sans Arabic", sans-serif;
  -webkit-font-smoothing: antialiased;
}

.homepage-view *,
.homepage-view *::before,
.homepage-view *::after {
  box-sizing: border-box;
}

.section-bleed {
  position: relative;
  width: 100vw;
  max-width: 100vw;
  min-width: 0;
  margin-inline: calc(50% - 50vw);
}

.section-container {
  width: 100%;
  max-width: 82rem;
  margin-inline: auto;
  padding-inline: 2rem;
}

.homepage-view h1,
.homepage-view h2,
.homepage-view h3,
.homepage-view p {
  margin-top: 0;
}

.homepage-view .section-title {
  margin-bottom: 1.4rem;
  color: var(--dark);
  font-family: "Reem Kufi", "IBM Plex Sans Arabic", sans-serif;
  font-size: clamp(2rem, 3.7vw, 3.35rem);
  font-weight: 800;
  line-height: 1.48;
  letter-spacing: -0.04em;
}

.homepage-view .section-description {
  color: var(--muted);
  font-size: 0.96rem;
  line-height: 2.1;
}

.homepage-view .section-eyebrow {
  display: flex;
  align-items: center;
  gap: 0.7rem;
  margin-bottom: 1.3rem;
  color: var(--blue-dark);
  font-size: 0.78rem;
  font-weight: 800;
  letter-spacing: 0.035em;
}

.homepage-view .section-eyebrow > span {
  display: inline-block;
  width: 27px;
  height: 2px;
  background: var(--blue);
  transform-origin: right center;
}

.homepage-view .section-eyebrow.light {
  color: var(--blue-light);
}

/* =========================================================
   HERO
========================================================= */

.hero {
  position: relative;
  display: flex;
  min-height: max(760px, calc(100svh - 90px));
  align-items: center;
  overflow: hidden;
  isolation: isolate;
  background: var(--dark);
  color: white;
}

.hero-image,
.hero-overlay,
.hero-grid-overlay,
.three-background {
  position: absolute;
  inset: 0;
}

.hero-image {
  z-index: -4;
  background-position: center;
  background-size: cover;
  transform: scale(1.08);
  will-change: transform;
}

.hero-overlay {
  z-index: -3;
  background:
    linear-gradient(105deg, rgba(20, 30, 36, 0.96), rgba(20, 30, 36, 0.78) 48%, rgba(20, 30, 36, 0.52)),
    linear-gradient(to top, rgba(18, 28, 34, 0.96), transparent 65%);
}

.three-background {
  z-index: -2;
  overflow: hidden;
  pointer-events: none;
  opacity: 0.78;
  mask-image: linear-gradient(to left, black 5%, transparent 90%);
}

.three-background canvas {
  display: block;
  width: 100%;
  height: 100%;
}

.hero-grid-overlay {
  z-index: -1;
  pointer-events: none;
  background-image:
    linear-gradient(rgba(255,255,255,0.035) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255,255,255,0.035) 1px, transparent 1px);
  background-size: 65px 65px;
  opacity: 0.45;
  mask-image: linear-gradient(to left, black, transparent 90%);
}

.hero-content {
  position: relative;
  z-index: 2;
  display: flex;
  min-height: 760px;
  flex-direction: column;
  justify-content: center;
  padding-top: 7rem;
  padding-bottom: 5rem;
}

.hero-copy {
  max-width: 850px;
}

.hero-badge {
  display: inline-flex;
  align-items: center;
  gap: 0.7rem;
  border: 1px solid rgba(120, 201, 237, 0.32);
  background: rgba(42, 169, 227, 0.09);
  padding: 0.75rem 1rem;
  color: #b5e4f7;
  font-size: 0.78rem;
  backdrop-filter: blur(12px);
}

.hero-badge i {
  color: var(--blue-light);
}

.hero-title {
  margin-top: 2rem;
  margin-bottom: 1.5rem;
  color: white;
  font-family: "Reem Kufi", "IBM Plex Sans Arabic", sans-serif;
  font-size: clamp(2.8rem, 5.5vw, 5.5rem);
  font-weight: 800;
  line-height: 1.35;
  letter-spacing: -0.055em;
}

.hero-title span {
  display: block;
  color: var(--blue-light);
}

.hero-description {
  max-width: 680px;
  margin-bottom: 2rem;
  color: #c8d4d9;
  font-size: 1rem;
  line-height: 2.15;
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.85rem;
}

.button-primary,
.button-secondary,
.button-outline {
  position: relative;
  display: inline-flex;
  min-height: 54px;
  align-items: center;
  justify-content: center;
  gap: 0.9rem;
  overflow: hidden;
  padding: 0.55rem 1.5rem;
  font-size: 0.84rem;
  font-weight: 800;
  text-decoration: none;
  transition: background 0.3s ease, color 0.3s ease, border-color 0.3s ease, transform 0.3s ease, box-shadow 0.3s ease;
}

.button-primary {
  border: 1px solid var(--blue);
  background: var(--blue);
  color: var(--dark);
}

.button-primary:hover {
  transform: translateY(-3px);
  border-color: var(--blue-light);
  background: var(--blue-light);
  box-shadow: 0 12px 28px rgba(42, 169, 227, 0.2);
}

.button-primary i,
.button-secondary i,
.button-outline i {
  transition: transform 0.3s ease;
}

.button-primary:hover i,
.button-outline:hover i {
  transform: translateX(-4px);
}

.button-secondary {
  border: 1px solid rgba(255,255,255,0.3);
  background: rgba(255,255,255,0.04);
  color: white;
  backdrop-filter: blur(10px);
}

.button-secondary:hover {
  border-color: var(--blue);
  background: rgba(42,169,227,0.1);
  color: var(--blue-light);
}

.hero-bottom {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 2rem;
  margin-top: 5rem;
  border-top: 1px solid rgba(255,255,255,0.16);
  padding-top: 2rem;
}

.hero-caption {
  display: flex;
  align-items: center;
  gap: 0.8rem;
  color: #c0cbd0;
  font-size: 0.8rem;
}

.caption-line {
  width: 30px;
  height: 2px;
  background: var(--blue);
}

.hero-stats {
  display: grid;
  width: min(650px, 70%);
  grid-template-columns: repeat(4, 1fr);
  gap: 1rem;
}

.hero-stat {
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
}

.hero-stat strong {
  color: var(--blue-light);
  font-family: "Reem Kufi", sans-serif;
  font-size: 2rem;
  font-weight: 800;
}

.hero-stat strong span {
  margin-inline-start: 2px;
}

.hero-stat small {
  color: #c5d0d5;
  font-size: 0.7rem;
}

.hero-scroll-indicator {
  position: absolute;
  z-index: 2;
  bottom: 2rem;
  left: 2rem;
  display: flex;
  align-items: center;
  gap: 0.7rem;
  color: #c2d0d6;
  font-size: 0.7rem;
}

.hero-scroll-indicator i {
  color: var(--blue-light);
  animation: scroll-down 1.8s ease-in-out infinite;
}

@keyframes scroll-down {
  0%, 100% { transform: translateY(-3px); }
  50% { transform: translateY(4px); }
}

.hero-bottom-line {
  position: absolute;
  right: 0;
  bottom: 0;
  left: 0;
  height: 3px;
  background: linear-gradient(to left, var(--blue), transparent);
}

/* =========================================================
   ABOUT
========================================================= */

.about-section {
  padding-block: 8rem;
  background: var(--white);
}

.about-layout {
  display: grid;
  grid-template-columns: 1fr 0.95fr;
  align-items: center;
  gap: 6rem;
}

.about-content {
  max-width: 650px;
}

.about-content .section-title {
  max-width: 600px;
}

.about-content > .section-description {
  margin-bottom: 2rem;
}

.about-highlights {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 0.8rem;
  margin-bottom: 2rem;
}

.highlight-item {
  display: flex;
  min-height: 68px;
  align-items: center;
  gap: 0.8rem;
  border: 1px solid #e5e9e6;
  background: #f8f9f7;
  padding: 0.8rem;
  color: var(--dark);
  font-size: 0.78rem;
  font-weight: 700;
  transition: 0.3s ease;
}

.highlight-item:hover {
  transform: translateY(-3px);
  border-color: var(--blue);
  background: white;
  box-shadow: 0 10px 25px rgba(31,42,48,0.05);
}

.highlight-icon {
  display: flex;
  width: 36px;
  height: 36px;
  flex-shrink: 0;
  align-items: center;
  justify-content: center;
  background: #e8f4f9;
  color: var(--blue-dark);
}

.text-link {
  display: inline-flex;
  align-items: center;
  gap: 1rem;
  color: var(--blue-dark);
  font-size: 0.83rem;
  font-weight: 800;
  text-decoration: none;
}

.text-link i {
  transition: transform 0.3s ease;
}

.text-link:hover i {
  transform: translateX(-5px);
}

.about-visual {
  position: relative;
  padding: 1.2rem 1.2rem 2rem 0;
}

.about-image-frame {
  position: relative;
  height: 490px;
  overflow: hidden;
  background: var(--concrete);
}

.about-image-frame::after {
  position: absolute;
  inset: 0;
  border: 1px solid rgba(255,255,255,0.22);
  content: "";
  pointer-events: none;
}

.about-image-frame img {
  width: 100%;
  height: 115%;
  object-fit: cover;
  will-change: transform;
}

.image-corner-label {
  position: absolute;
  right: 0;
  bottom: 0;
  left: 0;
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: linear-gradient(transparent, rgba(20,30,35,0.82));
  padding: 3rem 1.5rem 1.2rem;
  color: white;
}

.image-corner-label span:first-child {
  font-family: "Reem Kufi", sans-serif;
  font-size: 2rem;
  font-weight: 800;
}

.image-corner-label span:last-child {
  font-size: 0.6rem;
  letter-spacing: 0.15em;
}

.experience-card {
  position: absolute;
  bottom: 0;
  left: -1.5rem;
  display: flex;
  align-items: center;
  gap: 1rem;
  border-right: 4px solid var(--blue);
  background: var(--dark);
  padding: 1.3rem 1.5rem;
  color: white;
  box-shadow: 0 15px 35px rgba(31,42,48,0.18);
}

.experience-card strong {
  color: var(--blue-light);
  font-family: "Reem Kufi", sans-serif;
  font-size: 2.8rem;
}

.experience-card span {
  color: #d1dce1;
  font-size: 0.75rem;
  line-height: 1.8;
}

.about-vertical-label {
  position: absolute;
  top: 0;
  left: -2.5rem;
  color: #a6b1b2;
  font-size: 0.6rem;
  letter-spacing: 0.2em;
  writing-mode: vertical-rl;
}

/* =========================================================
   SERVICES
========================================================= */

.services-section {
  padding-block: 7rem;
  background-color: #f0f2ef;
  background-image:
    linear-gradient(rgba(31,42,48,0.025) 1px, transparent 1px),
    linear-gradient(90deg, rgba(31,42,48,0.025) 1px, transparent 1px);
  background-size: 38px 38px;
}

.section-heading {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 3rem;
  margin-bottom: 3.5rem;
}

.section-heading .section-title {
  margin-bottom: 0;
}

.heading-description {
  max-width: 450px;
  margin-bottom: 0.5rem;
}

.services-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1.2rem;
}

.service-card {
  position: relative;
  display: flex;
  min-height: 380px;
  flex-direction: column;
  justify-content: space-between;
  overflow: hidden;
  border: 1px solid #dfe4e1;
  background: white;
  padding: 2rem;
  transition: transform 0.35s ease, border-color 0.35s ease, box-shadow 0.35s ease;
}

.service-card::before {
  position: absolute;
  top: 0;
  right: 0;
  width: 3px;
  height: 0;
  background: var(--blue);
  content: "";
  transition: height 0.35s ease;
}

.service-card:hover {
  transform: translateY(-7px);
  border-color: rgba(42,169,227,0.5);
  box-shadow: 0 20px 45px rgba(31,42,48,0.09);
}

.service-card:hover::before {
  height: 100%;
}

.service-top {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
}

.service-number {
  color: #e3e9e7;
  font-family: "Reem Kufi", sans-serif;
  font-size: 3.5rem;
  font-weight: 800;
  line-height: 1;
}

.service-icon {
  display: flex;
  width: 55px;
  height: 55px;
  align-items: center;
  justify-content: center;
  background: var(--dark);
  color: var(--blue-light);
  font-size: 1.4rem;
  transition: 0.3s ease;
}

.service-card:hover .service-icon {
  background: var(--blue);
  color: var(--dark);
}

.service-content h3 {
  margin-block: 1.3rem 0.7rem;
  color: var(--dark);
  font-family: "Reem Kufi", sans-serif;
  font-size: 1.25rem;
  font-weight: 800;
}

.service-content > p {
  color: var(--muted);
  font-size: 0.84rem;
  line-height: 2;
}

.service-features {
  display: grid;
  gap: 0.65rem;
  margin-top: 1.2rem;
  padding: 0;
  list-style: none;
}

.service-features li {
  display: flex;
  align-items: center;
  gap: 0.6rem;
  color: #637078;
  font-size: 0.75rem;
}

.service-features i {
  color: var(--blue-dark);
  font-size: 0.7rem;
}

.service-link {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: 1.8rem;
  border-top: 1px solid #e8ece9;
  padding-top: 1.2rem;
  color: var(--blue-dark);
  font-size: 0.78rem;
  font-weight: 800;
  text-decoration: none;
}

.service-link i {
  transition: transform 0.3s ease;
}

.service-link:hover i {
  transform: translateX(-5px);
}

.section-footer-link {
  display: flex;
  justify-content: center;
  margin-top: 3rem;
}

.button-outline {
  border: 1px solid #cdd7d5;
  background: transparent;
  color: var(--dark);
}

.button-outline:hover {
  transform: translateY(-2px);
  border-color: var(--blue);
  background: white;
  color: var(--blue-dark);
}

/* =========================================================
   PROJECTS
========================================================= */

.projects-section {
  padding-block: 8rem;
  background: white;
}

.projects-heading-side {
  max-width: 440px;
}

.projects-heading-side .text-link {
  margin-top: 1rem;
}

.projects-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1.3rem;
}

.project-card {
  overflow: hidden;
  border: 1px solid #e1e6e3;
  background: white;
  transition: transform 0.35s ease, border-color 0.35s ease, box-shadow 0.35s ease;
}

.project-card:hover {
  transform: translateY(-6px);
  border-color: rgba(42,169,227,0.5);
  box-shadow: 0 20px 45px rgba(31,42,48,0.09);
}

.project-image {
  position: relative;
  display: block;
  aspect-ratio: 4 / 3;
  overflow: hidden;
  background: #e8ecea;
}

.project-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.8s ease;
}

.project-card:hover .project-image img {
  transform: scale(1.07);
}

.project-image-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(to top, rgba(15,25,30,0.78), transparent 68%);
}

.project-index {
  position: absolute;
  top: 1rem;
  left: 1rem;
  color: white;
  font-family: "Reem Kufi", sans-serif;
  font-size: 1.3rem;
  font-weight: 800;
}

.project-category {
  position: absolute;
  top: 1rem;
  right: 1rem;
  background: rgba(31,42,48,0.85);
  padding: 0.5rem 0.8rem;
  color: white;
  font-size: 0.68rem;
  backdrop-filter: blur(8px);
}

.project-status {
  position: absolute;
  right: 1rem;
  bottom: 1rem;
  padding: 0.45rem 0.7rem;
  color: white;
  font-size: 0.65rem;
}

.project-status.completed {
  background: #23865c;
}

.project-status.ongoing {
  background: #b17a2a;
}

.project-open {
  position: absolute;
  bottom: 1rem;
  left: 1rem;
  display: flex;
  width: 38px;
  height: 38px;
  align-items: center;
  justify-content: center;
  background: var(--blue);
  color: var(--dark);
  opacity: 0;
  transform: translateY(8px);
  transition: 0.3s ease;
}

.project-card:hover .project-open {
  opacity: 1;
  transform: translateY(0);
}

.project-info {
  padding: 1.4rem;
}

.project-meta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.7rem;
  color: #839096;
  font-size: 0.7rem;
}

.project-meta span:first-child {
  display: flex;
  align-items: center;
  gap: 0.4rem;
}

.project-meta i {
  color: var(--blue-dark);
}

.project-info h3 {
  margin-block: 1rem 0.6rem;
  color: var(--dark);
  font-family: "Reem Kufi", sans-serif;
  font-size: 1.2rem;
  font-weight: 800;
}

.project-info > p {
  display: -webkit-box;
  overflow: hidden;
  color: var(--muted);
  font-size: 0.8rem;
  line-height: 1.9;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
}

.project-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.7rem;
  margin-top: 1.2rem;
  border-top: 1px solid #e8ece9;
  padding-top: 1rem;
  color: var(--blue-dark);
  font-size: 0.72rem;
  font-weight: 700;
}

.project-footer a {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  color: var(--dark);
  text-decoration: none;
}

.project-footer a:hover {
  color: var(--blue-dark);
}

.empty-projects {
  display: grid;
  min-height: 200px;
  place-content: center;
  justify-items: center;
  gap: 1rem;
  border: 1px dashed #cbd5d2;
  color: var(--muted);
}

.empty-projects i {
  color: var(--blue-dark);
  font-size: 2rem;
}

/* =========================================================
   WHY US
========================================================= */

.why-section {
  position: relative;
  overflow: hidden;
  padding-block: 8rem;
  background: var(--dark);
  color: white;
}

.why-pattern {
  position: absolute;
  inset: 0;
  pointer-events: none;
  background-image:
    linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px);
  background-size: 60px 60px;
  mask-image: linear-gradient(to left, black, transparent);
}

.why-glow {
  position: absolute;
  top: -180px;
  left: -140px;
  width: 450px;
  height: 450px;
  border-radius: 50%;
  background: rgba(42,169,227,0.08);
  filter: blur(80px);
  pointer-events: none;
}

.why-heading {
  position: relative;
  max-width: 680px;
  margin-bottom: 4rem;
}

.light-title {
  color: white !important;
}

.why-heading > p {
  max-width: 550px;
  color: #b7c5cb;
  font-size: 0.92rem;
  line-height: 2;
}

.why-grid {
  position: relative;
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 1rem;
}

.why-card {
  min-height: 260px;
  border: 1px solid rgba(255,255,255,0.11);
  background: rgba(255,255,255,0.035);
  padding: 1.7rem;
  transition: 0.3s ease;
}

.why-card:hover {
  transform: translateY(-6px);
  border-color: rgba(120,201,237,0.5);
  background: rgba(255,255,255,0.07);
}

.why-card-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.why-icon {
  display: flex;
  width: 48px;
  height: 48px;
  align-items: center;
  justify-content: center;
  background: rgba(42,169,227,0.12);
  color: var(--blue-light);
  font-size: 1.1rem;
}

.why-number {
  color: rgba(255,255,255,0.2);
  font-family: "Reem Kufi", sans-serif;
  font-size: 1.3rem;
  font-weight: 800;
}

.why-card h3 {
  margin-block: 1.7rem 0.8rem;
  color: white;
  font-family: "Reem Kufi", sans-serif;
  font-size: 1.05rem;
  font-weight: 800;
}

.why-card p {
  margin-bottom: 0;
  color: #b8c5ca;
  font-size: 0.8rem;
  line-height: 2;
}

/* =========================================================
   PROCESS
========================================================= */

.process-section {
  padding-block: 8rem;
  background: #f5f6f3;
}

.process-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 1rem;
}

.process-card {
  position: relative;
  min-height: 250px;
  border: 1px solid #dfe5e1;
  background: white;
  padding: 1.7rem;
  transition: 0.3s ease;
}

.process-card:hover {
  transform: translateY(-5px);
  border-color: var(--blue);
  box-shadow: 0 16px 35px rgba(31,42,48,0.07);
}

.process-number {
  display: flex;
  width: 52px;
  height: 52px;
  align-items: center;
  justify-content: center;
  background: var(--dark);
  color: var(--blue-light);
  font-family: "Reem Kufi", sans-serif;
  font-size: 1rem;
  font-weight: 800;
}

.process-card-line {
  width: 35px;
  height: 2px;
  margin-top: 1.5rem;
  background: var(--blue);
  transition: width 0.3s ease;
}

.process-card:hover .process-card-line {
  width: 65px;
}

.process-card h3 {
  margin-block: 1.2rem 0.6rem;
  color: var(--dark);
  font-family: "Reem Kufi", sans-serif;
  font-size: 1.05rem;
  font-weight: 800;
}

.process-card p {
  margin-bottom: 0;
  color: var(--muted);
  font-size: 0.8rem;
  line-height: 2;
}

/* =========================================================
   TESTIMONIALS
========================================================= */

.testimonials-section {
  padding-block: 8rem;
  background: #e9ebe8;
  background-image:
    linear-gradient(rgba(31,42,48,0.025) 1px, transparent 1px),
    linear-gradient(90deg, rgba(31,42,48,0.025) 1px, transparent 1px);
  background-size: 40px 40px;
}

.testimonials-heading {
  max-width: 650px;
  margin-bottom: 3rem;
}

.testimonials-heading .section-description {
  max-width: 480px;
}

.testimonials-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1.2rem;
}

.testimonial-card {
  position: relative;
  border: 1px solid #dce2df;
  background: white;
  padding: 2rem;
  transition: 0.3s ease;
}

.testimonial-card:hover {
  transform: translateY(-4px);
  border-color: rgba(42,169,227,0.5);
  box-shadow: 0 15px 35px rgba(31,42,48,0.07);
}

.testimonial-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.testimonial-top > i {
  color: #dceef5;
  font-size: 2rem;
}

.testimonial-rating {
  display: flex;
  gap: 0.25rem;
  color: #d79c38;
  font-size: 0.7rem;
}

.testimonial-content {
  min-height: 100px;
  margin-block: 1.5rem;
  color: #59666d;
  font-size: 0.88rem;
  line-height: 2.1;
}

.testimonial-author {
  display: flex;
  align-items: center;
  gap: 0.9rem;
  border-top: 1px solid #e8ece9;
  padding-top: 1.3rem;
}

.author-avatar {
  display: flex;
  width: 45px;
  height: 45px;
  flex-shrink: 0;
  align-items: center;
  justify-content: center;
  background: var(--dark);
  color: var(--blue-light);
  font-family: "Reem Kufi", sans-serif;
  font-size: 1.1rem;
  font-weight: 800;
}

.testimonial-author > div:last-child {
  display: grid;
  gap: 0.3rem;
}

.testimonial-author strong {
  color: var(--dark);
  font-size: 0.8rem;
}

.testimonial-author span {
  color: var(--muted);
  font-size: 0.68rem;
}

/* =========================================================
   CTA
========================================================= */

.cta-section {
  position: relative;
  overflow: hidden;
  padding: 8rem 1.5rem 5rem;
  background: var(--dark);
  color: white;
}

.cta-background,
.cta-overlay,
.cta-grid-pattern {
  position: absolute;
  inset: 0;
}

.cta-background {
  background-position: center;
  background-size: cover;
  opacity: 0.18;
}

.cta-overlay {
  background: linear-gradient(120deg, rgba(19,29,35,0.98), rgba(31,42,48,0.88));
}

.cta-grid-pattern {
  background-image:
    linear-gradient(rgba(255,255,255,0.035) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255,255,255,0.035) 1px, transparent 1px);
  background-size: 55px 55px;
}

.cta-content {
  position: relative;
  z-index: 2;
  max-width: 850px;
  margin-inline: auto;
  text-align: center;
}

.cta-content .section-eyebrow {
  justify-content: center;
}

.cta-content h2 {
  margin-block: 1.5rem;
  color: white;
  font-family: "Reem Kufi", sans-serif;
  font-size: clamp(2.2rem, 4.5vw, 4rem);
  font-weight: 800;
  line-height: 1.5;
}

.cta-content > p {
  max-width: 620px;
  margin: 0 auto 2rem;
  color: #c3d0d5;
  font-size: 0.95rem;
  line-height: 2.1;
}

.cta-bottom-label {
  position: relative;
  display: flex;
  justify-content: space-between;
  gap: 1rem;
  margin-top: 6rem;
  border-top: 1px solid rgba(255,255,255,0.15);
  padding-top: 1.3rem;
  color: #91a2aa;
  font-size: 0.62rem;
  letter-spacing: 0.15em;
}

/* =========================================================
   RESPONSIVE
========================================================= */

@media (min-width: 1600px) {
  .section-container {
    max-width: 88rem;
  }
}

@media (max-width: 1100px) {
  .about-layout {
    gap: 3rem;
  }

  .why-grid,
  .process-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .services-grid,
  .projects-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 767px) {
  .section-container {
    padding-inline: 1.15rem;
  }

  .hero {
    min-height: 760px;
  }

  .hero-content {
    min-height: 760px;
    padding-top: 5rem;
    padding-bottom: 3rem;
  }

  .hero-title {
    font-size: clamp(2.5rem, 10vw, 3.6rem);
  }

  .hero-description {
    font-size: 0.88rem;
  }

  .hero-bottom {
    display: block;
    margin-top: 3rem;
  }

  .hero-caption {
    margin-bottom: 1.5rem;
  }

  .hero-stats {
    width: 100%;
    grid-template-columns: repeat(2, 1fr);
    gap: 1.3rem 0.8rem;
  }

  .hero-stat strong {
    font-size: 1.7rem;
  }

  .hero-scroll-indicator {
    display: none;
  }

  .hero-actions {
    align-items: stretch;
  }

  .hero-actions > a {
    flex: 1;
  }

  .three-background {
    opacity: 0.38;
  }

  .about-section,
  .services-section,
  .projects-section,
  .why-section,
  .process-section,
  .testimonials-section {
    padding-block: 5rem;
  }

  .about-layout {
    grid-template-columns: 1fr;
    gap: 3.5rem;
  }

  .about-visual {
    margin-inline: 0.5rem;
  }

  .about-image-frame {
    height: 340px;
  }

  .experience-card {
    left: -0.5rem;
  }

  .about-vertical-label {
    left: -1.3rem;
  }

  .about-highlights {
    gap: 0.55rem;
  }

  .highlight-item {
    min-height: 64px;
    padding: 0.6rem;
    font-size: 0.69rem;
  }

  .section-heading {
    display: block;
    margin-bottom: 2.5rem;
  }

  .section-heading .section-title {
    margin-bottom: 1rem;
  }

  .heading-description {
    margin-top: 1rem;
  }

  .projects-heading-side .text-link {
    margin-top: 0.7rem;
  }

  .services-grid,
  .projects-grid {
    grid-template-columns: 1fr;
    gap: 1rem;
  }

  .service-card {
    min-height: 320px;
    padding: 1.5rem;
  }

  .project-image {
    aspect-ratio: 16 / 10;
  }

  .why-heading {
    margin-bottom: 2.5rem;
  }

  .why-grid,
  .process-grid {
    grid-template-columns: 1fr;
    gap: 0.8rem;
  }

  .why-card,
  .process-card {
    min-height: auto;
    padding: 1.5rem;
  }

  .testimonials-grid {
    grid-template-columns: 1fr;
  }

  .testimonial-card {
    padding: 1.5rem;
  }

  .testimonial-content {
    min-height: auto;
  }

  .cta-section {
    padding: 5rem 1.2rem 2rem;
  }

  .cta-content h2 {
    font-size: 2.2rem;
  }

  .cta-bottom-label {
    margin-top: 4rem;
    font-size: 0.52rem;
  }
}

@media (max-width: 380px) {
  .hero-actions {
    flex-direction: column;
  }

  .hero-actions > a {
    width: 100%;
  }

  .hero-title {
    font-size: 2.3rem;
  }

  .about-highlights {
    grid-template-columns: 1fr;
  }

  .section-title {
    font-size: 1.9rem !important;
  }
}

/* =========================================================
   ACCESSIBILITY
========================================================= */

.homepage-view a:focus-visible,
.homepage-view button:focus-visible {
  outline: 3px solid var(--blue);
  outline-offset: 4px;
}

.homepage-view ::selection {
  background: var(--blue);
  color: var(--dark);
}

@media (prefers-reduced-motion: reduce) {
  .homepage-view *,
  .homepage-view *::before,
  .homepage-view *::after {
    scroll-behavior: auto !important;
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }

  .three-background {
    display: none;
  }
}
</style>
