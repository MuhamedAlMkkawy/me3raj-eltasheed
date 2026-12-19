<template>
  <main ref="pageRoot" class="about-page" dir="rtl">
    <!-- ================= HERO ================= -->
    <section ref="heroSection" class="hero-section" dir="rtl">
      <div class="hero-background">
        <div class="hero-image"></div>
        <div class="hero-overlay"></div>
        <div class="hero-grid"></div>
        <canvas ref="heroCanvas" class="hero-canvas"></canvas>
      </div>

      <!-- Animated architectural shape - LEFT -->
      <div class="hero-architecture" aria-hidden="true">
        <svg
          class="architecture-svg"
          viewBox="0 0 620 620"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="architectureGradient" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#2AA9E3" />
              <stop offset="100%" stop-color="#C7D8E1" />
            </linearGradient>

            <filter id="architectureGlow">
              <feGaussianBlur stdDeviation="4" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          <g class="architecture-lines" filter="url(#architectureGlow)">
            <path d="M115 115 L445 95 L465 440 L145 490 Z" />
            <path d="M115 115 L245 55 L505 85 L445 95" />
            <path d="M445 95 L505 85 L520 415 L465 440" />
            <path d="M145 490 L245 430 L465 440" />
            <path d="M245 55 L245 430" />
            <path d="M115 115 L145 490" />
            <path d="M445 95 L465 440" />
            <path d="M125 205 L451 190" />
            <path d="M135 300 L458 285" />
            <path d="M140 395 L462 380" />
            <path d="M205 105 L220 478" />
            <path d="M315 100 L325 460" />
            <path d="M390 98 L405 450" />
            <path d="M115 115 L505 85" />
            <path d="M145 490 L520 415" />
            <path d="M245 55 L245 430" />
          </g>

          <g class="architecture-secondary">
            <path d="M70 145 L480 40 L550 470 L130 550 Z" />
            <path d="M75 145 L130 550" />
            <path d="M480 40 L550 470" />
            <path d="M70 145 L550 470" />
            <path d="M480 40 L130 550" />
          </g>

          <g class="architecture-points">
            <circle cx="115" cy="115" r="4" />
            <circle cx="445" cy="95" r="4" />
            <circle cx="465" cy="440" r="4" />
            <circle cx="145" cy="490" r="4" />
            <circle cx="245" cy="55" r="4" />
            <circle cx="505" cy="85" r="4" />
          </g>
        </svg>

        <div class="architecture-caption">
          <span>ARCHITECTURE</span>
          <span>01 / 04</span>
        </div>
      </div>

      <!-- RIGHT CONTENT -->
      <div class="hero-container">
        <div class="hero-content">
          <div class="hero-content-inner">
            <div class="hero-eyebrow">
              <span class="eyebrow-dot"></span>
              <span>معراج التشييد للمقاولات العامة</span>
            </div>

            <h1 class="hero-title">
              {{ c.tagline || "حلول متكاملة في البناء والتشييد" }}
            </h1>

            <p class="hero-description">
              {{ c.description || "شركة معراج التشييد للمقاولات العامة شركة سعودية مقرها الرياض وتقدم حلولاً متكاملة في البناء والتشييد." }}
            </p>

            <div class="hero-actions">
              <NuxtLink to="/projects" class="hero-btn hero-btn-primary">
                <span>استكشف مشاريعنا</span>
                <span class="hero-btn-icon">←</span>
              </NuxtLink>

              <NuxtLink to="/contact" class="hero-btn hero-btn-outline">
                <span>تواصل معنا</span>
                <span class="hero-btn-icon">↗</span>
              </NuxtLink>
            </div>

            <div class="hero-features">
              <div class="hero-feature">
                <span class="feature-icon">✧</span>
                <span>جودة بمعايير موثوقة</span>
              </div>
              <div class="hero-feature">
                <span class="feature-icon">▤</span>
                <span>خبرة في قطاع الإنشاءات</span>
              </div>
              <div class="hero-feature">
                <span class="feature-icon">◇</span>
                <span>التزام وجودة في التنفيذ</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="hero-bottom-label">
        <span>ME'RAJ AL-TASHYEED</span>
        <span>BUILDING THE FUTURE</span>
      </div>
    </section>


    <!-- ================= ABOUT STORY ================= -->
    <section class="story-section section-space">
      <div class="content-container">
        <div class="story-grid">
          <div class="story-content reveal-item">
            <div class="section-kicker">
              <span></span>
              من نحن
            </div>

            <h2 class="section-heading">
              {{ c.tagline || "حلول متكاملة في البناء والتشييد" }}
            </h2>

            <p class="section-description">
              {{
                c.description ||
                "شركة سعودية مقرها الرياض تقدم حلولاً متكاملة في أعمال البنية التحتية والخرسانة والمنشآت المعدنية والأعمال الكهروميكانيكية والتشطيبات."
              }}
            </p>

            <div class="story-highlights">
              <div class="story-highlight">
                <span class="highlight-icon">
                  <i class="pi pi-check-circle"></i>
                </span>
                <span>الجودة والإتقان</span>
              </div>

              <div class="story-highlight">
                <span class="highlight-icon">
                  <i class="pi pi-shield"></i>
                </span>
                <span>الثقة والالتزام</span>
              </div>
            </div>

            <div class="story-actions">
              <NuxtLink to="/projects" class="btn-dark">
                استعرض مشاريعنا
                <i class="pi pi-arrow-left"></i>
              </NuxtLink>

              <NuxtLink to="/services" class="btn-light">
                خدماتنا
                <i class="pi pi-arrow-left"></i>
              </NuxtLink>
            </div>
          </div>

          <div class="story-visual reveal-item">
            <div class="story-image-frame">
              <img
                :src="ABOUT_IMAGE"
                alt="مشاريع معراج التشييد للمقاولات العامة"
                loading="lazy"
                @error="onImgError"
              />

              <div class="story-image-overlay"></div>

              <div class="story-image-caption">
                <span></span>
                نبني للمستقبل
              </div>
            </div>

            <div v-if="projects.length" class="experience-card">
              <strong>{{ projects.length }}</strong>
              <span>
                مشروعاً في سجل الأعمال
                <br />
                وفق بيانات الشركة
              </span>
            </div>

            <div class="story-corner story-corner-top"></div>
            <div class="story-corner story-corner-bottom"></div>
          </div>
        </div>
      </div>
    </section>

    <!-- ================= VISION & MISSION ================= -->
    <section class="pillars-section section-space">
      <div class="content-container">
        <div class="section-header reveal-item">
          <div>
            <div class="section-kicker">
              <span></span>
              وجهتنا ومبادئنا
            </div>

            <h2 class="section-heading">رؤيتنا ورسالتنا</h2>
          </div>

          <p class="section-header-description">
            نعمل وفق رؤية واضحة ورسالة تضع الجودة والعميل في صميم كل مشروع.
          </p>
        </div>

        <div class="pillars-grid">
          <article
            v-for="(card, index) in pillars"
            :key="card.title"
            class="pillar-card reveal-item"
            :class="{ 'pillar-card-dark': index === 0 }"
          >
            <span class="pillar-number">
              {{ index === 0 ? "01" : "02" }}
            </span>

            <div class="pillar-icon">
              <i :class="['pi', card.icon]"></i>
            </div>

            <span class="pillar-label">{{ card.label }}</span>

            <h3>{{ card.title }}</h3>

            <p>{{ card.text }}</p>

            <span class="pillar-line"></span>
          </article>
        </div>
      </div>
    </section>

    <!-- ================= VALUES ================= -->
    <section
      ref="valuesSection"
      class="values-section section-space"
      aria-labelledby="valuesHeading"
    >
      <div class="values-3d-background" aria-hidden="true">
        <canvas ref="valuesCanvas" class="values-canvas"></canvas>
      </div>

      <div class="values-glow values-glow-one" aria-hidden="true"></div>
      <div class="values-glow values-glow-two" aria-hidden="true"></div>

      <div class="content-container values-content">
        <div class="section-header values-header">
          <div class="values-heading-content">
            <div class="section-kicker">
              <span></span>
              ما نبني عليه
            </div>

            <h2 id="valuesHeading" class="section-heading">
              قيم هي <span class="values-heading-accent">أعمدة</span> كل مشروع
            </h2>
          </div>

          <p class="section-header-description">
            كما لا يقوم مبنى بلا أعمدة متينة، لا يقوم عملنا إلا على هذه المبادئ.
          </p>
        </div>

        <div class="values-grid">
          <article
            v-for="(value, index) in values"
            :key="value"
            class="value-card"
          >
            <div class="value-card-top">
              <span class="value-number">
                {{ String(index + 1).padStart(2, "0") }}
              </span>

              <span class="value-icon" aria-hidden="true">
                <i class="pi pi-check"></i>
              </span>
            </div>

            <div class="value-card-content">
              <span class="value-card-index">
                PRINCIPLE {{ String(index + 1).padStart(2, "0") }}
              </span>
              <p>{{ value }}</p>
            </div>

            <span class="value-bottom-line" aria-hidden="true"></span>
          </article>
        </div>

        <div class="values-note">
          <span class="values-note-line" aria-hidden="true"></span>

          <div class="values-note-content">
            <i class="pi pi-building" aria-hidden="true"></i>
            <p>الأساس · الجودة والسلامة والالتزام بالوقت</p>
          </div>

          <span class="values-note-line" aria-hidden="true"></span>
        </div>
      </div>
    </section>

    <!-- ================= COMPANY PROFILE DETAILS ================= -->
    <section
      v-if="workAreas.length || qualityCommitments.length || strengths.length || organization.length || partners.length"
      class="section-space"
    >
      <div class="content-container space-y-12">
        <div v-if="workAreas.length || qualityCommitments.length || strengths.length">
          <div class="section-header reveal-item">
            <div>
              <div class="section-kicker"><span></span> مجالات العمل</div>
              <h2 class="section-heading">نطاقات التنفيذ والجودة</h2>
            </div>
          </div>

          <div class="grid gap-8 lg:grid-cols-3">
            <div v-if="workAreas.length" class="bg-white p-6 shadow-sm">
              <h3 class="mb-4 font-bold">مجالات العمل</h3>
              <ul class="space-y-3">
                <li v-for="area in workAreas" :key="area" class="flex items-start gap-3 text-sm leading-7">
                  <i class="pi pi-building mt-1 text-[#2AA9E3]"></i>
                  <span>{{ area }}</span>
                </li>
              </ul>
            </div>

            <div v-if="qualityCommitments.length" class="bg-white p-6 shadow-sm">
              <h3 class="mb-4 font-bold">الجودة والسلامة</h3>
              <ul class="space-y-3">
                <li v-for="item in qualityCommitments" :key="item" class="flex items-start gap-3 text-sm leading-7">
                  <i class="pi pi-shield mt-1 text-[#2AA9E3]"></i>
                  <span>{{ item }}</span>
                </li>
              </ul>
            </div>

            <div v-if="strengths.length" class="bg-white p-6 shadow-sm">
              <h3 class="mb-4 font-bold">نقاط القوة</h3>
              <ul class="space-y-3">
                <li v-for="item in strengths" :key="item" class="flex items-start gap-3 text-sm leading-7">
                  <i class="pi pi-check-circle mt-1 text-[#2AA9E3]"></i>
                  <span>{{ item }}</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div v-if="organization.length || partners.length" class="grid gap-8 lg:grid-cols-2">
          <div v-if="organization.length" class="bg-white p-6 shadow-sm">
            <div class="section-kicker"><span></span> الهيكل التنظيمي</div>
            <h2 class="section-heading mb-5">فريقنا وإداراتنا</h2>
            <ol class="grid gap-3 sm:grid-cols-2">
              <li v-for="(item, index) in organization" :key="item" class="flex items-start gap-3 text-sm leading-7">
                <span class="font-bold text-[#2AA9E3]">{{ String(index + 1).padStart(2, "0") }}</span>
                <span>{{ item }}</span>
              </li>
            </ol>
          </div>

          <div v-if="partners.length" class="bg-white p-6 shadow-sm">
            <div class="section-kicker"><span></span> شركاؤنا وعملاؤنا</div>
            <h2 class="section-heading mb-5">شراكات في قطاع التشييد</h2>
            <ul class="flex flex-wrap gap-2">
              <li v-for="partner in partners" :key="partner" class="border border-[#DDE5EA] px-3 py-2 text-sm">
                {{ partner }}
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <!-- ================= STATISTICS ================= -->
    <section v-if="projects.length" class="statistics-section section-space">
      <div class="statistics-decoration"></div>
      <div class="statistics-grid-bg"></div>

      <div class="content-container">
        <div class="section-header statistics-header reveal-item">
          <div>
            <div class="section-kicker light-kicker">
              <span></span>
              أرقام تعكس خبرتنا
            </div>

            <h2 class="section-heading">خبرة نصنع بها الفرق</h2>
          </div>

          <p class="section-header-description">
            نفخر بما حققناه من إنجازات، ونسعى دائماً إلى تقديم الأفضل في كل مشروع.
          </p>
        </div>

        <div class="statistics-grid">
          <div
            v-for="stat in stats"
            :key="stat.label"
            class="stat-item reveal-item"
          >
            <strong dir="ltr">{{ stat.value }}</strong>
            <span class="stat-line"></span>
            <p>{{ stat.label }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- ================= OFFICIAL INFORMATION ================= -->
    <section
      v-if="records.length || mapUrl"
      class="official-section section-space"
    >
      <div class="content-container">
        <div class="official-grid">
          <div v-if="records.length" class="official-content reveal-item">
            <div class="section-kicker">
              <span></span>
              البيانات الرسمية
            </div>

            <h2 class="section-heading">مقر الشركة وبيانات التواصل</h2>

            <p class="section-description">
              تواصل مع معراج التشييد أو تعرف على موقع مقرها الرئيس في الرياض.
            </p>

            <dl class="records-list">
              <div
                v-for="row in records"
                :key="row.label"
                class="record-item"
              >
                <span class="record-icon">
                  <i :class="['pi', row.icon]"></i>
                </span>

                <div class="record-content">
                  <dt>{{ row.label }}</dt>
                  <dd :dir="row.ltr ? 'ltr' : 'rtl'">
                    {{ row.value }}
                  </dd>
                </div>
              </div>
            </dl>

            <div class="official-actions">
              <a
                v-if="c.phone"
                :href="`tel:${digits(c.phone)}`"
                class="btn-dark"
              >
                <i class="pi pi-phone"></i>
                اتصل بنا
              </a>

              <a
                v-if="whatsappUrl"
                :href="whatsappUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="btn-light"
              >
                <i class="pi pi-whatsapp"></i>
                واتساب
              </a>
            </div>
          </div>

          <div v-if="mapUrl" class="map-wrapper reveal-item">
            <iframe
              :src="mapUrl"
              title="موقع الشركة"
              loading="lazy"
              referrerpolicy="no-referrer-when-downgrade"
              allowfullscreen
            ></iframe>
          </div>
        </div>
      </div>
    </section>

    <!-- ================= CTA ================= -->
    <section class="cta-section">
      <div class="cta-glow"></div>
      <div class="cta-grid-bg"></div>

      <div class="content-container">
        <div class="cta-content reveal-item">
          <div class="cta-text">
            <div class="section-kicker light-kicker">
              <span></span>
              شريكك الهندسي الموثوق
            </div>

            <h2>
              هل تبحث عن شريك إنشائي موثوق لمشروعك القادم؟
            </h2>

            <p>
              فريقنا الهندسي على أتم الاستعداد لدراسة متطلبات مشروعك وتقديم
              عروض أسعار متكاملة وجداول تنفيذ دقيقة.
            </p>
          </div>

          <NuxtLink to="/contact" class="btn-primary cta-button">
            <i class="pi pi-phone"></i>
            تواصل مع الفريق الهندسي
            <i class="pi pi-arrow-left"></i>
          </NuxtLink>
        </div>
      </div>
    </section>
  </main>
</template>

<script setup lang="ts">
import {
  ref,
  computed,
  onMounted,
  onBeforeUnmount,
  nextTick,
} from "vue";

import { useApiMethods } from "~/composables/useApiMethods";
import { API_ENDPOINTS } from "~/config/endpoints";
import type { CompanyInfo, Project } from "~/types";

// Explicit import — do not rely on Nuxt auto-import for correctness.
import { useImageFallback } from "~/composables/useImageFallback";

import * as THREE from "three";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/* ================================================
   PAGE CONFIGURATION
================================================ */

definePageMeta({
  key: (route) => route.fullPath,
});

const ABOUT_IMAGE =
  "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1800&q=90";

const { getMethod } = useApiMethods();
const { onImgError } = useImageFallback();

const pageRoot = ref<HTMLElement | null>(null);
const heroSection = ref<HTMLElement | null>(null);
const heroCanvas = ref<HTMLCanvasElement | null>(null);
const valuesSection = ref<HTMLElement | null>(null);
const valuesCanvas = ref<HTMLCanvasElement | null>(null);

const company = ref<CompanyInfo | null>(null);
const projects = ref<Project[]>([]);

const c = computed<Partial<CompanyInfo>>(() => company.value ?? {});

useHead({
  title: "عن شركة معراج التشييد للمقاولات العامة | الريادة في البناء",
  meta: [
    {
      name: "description",
      content:
        "تعرف على شركة معراج التشييد للمقاولات العامة ورؤيتها وخبراتها في تنفيذ المشاريع الإنشائية والتطوير العمراني بالمملكة العربية السعودية.",
    },
  ],
});

/* ================================================
   COMPANY DATA
================================================ */

const digits = (value: string) =>
  String(value).replace(/[^\d+]/g, "");

const pillars = computed(() => [
  {
    icon: "pi-eye",
    label: "الرؤية",
    title: "أين نتجه",
    text:
      c.value.vision ||
      "أن نكون من الشركات الرائدة والموثوقة في مجال المقاولات داخل المملكة العربية السعودية.",
  },
  {
    icon: "pi-flag",
    label: "الرسالة",
    title: "كيف نعمل",
    text:
      c.value.mission ||
      "تقديم حلول هندسية متكاملة بجودة عالية مع الالتزام بمعايير السلامة والجداول الزمنية ومتطلبات العملاء.",
  },
]);

const values = computed<string[]>(() =>
  Array.isArray(c.value.values) && c.value.values.length
    ? c.value.values
    : [
        "الالتزام بمواصفات المشاريع والمعايير المعتمدة",
        "تطبيق متطلبات الصحة والسلامة المهنية في مواقع العمل",
        "الفحص والتوثيق المستمران",
        "الالتزام بالجودة والوقت",
        "التنفيذ والتنسيق الموثوقان",
      ],
);

const stats = computed(() => [
  { value: projects.value.length, label: "مشروعاً في سجل الأعمال" },
  { value: projects.value.filter((project) => project.status === "completed").length, label: "مشروعاً مكتملاً" },
  { value: projects.value.filter((project) => project.status === "in_progress").length, label: "مشاريع قيد التنفيذ" },
  { value: workAreas.value.length, label: "مجالات عمل" },
]);

const workAreas = computed(() => c.value.workAreas || []);
const qualityCommitments = computed(() => c.value.qualityCommitments || []);
const strengths = computed(() => c.value.strengths || []);
const organization = computed(() => c.value.organization || []);
const partners = computed(() => c.value.partners || []);

const plate = computed(() =>
  [
    { label: "السجل التجاري", value: c.value.crNumber, ltr: true },
    { label: "الرقم الضريبي", value: c.value.vatNumber, ltr: true },
    { label: "المدينة", value: c.value.city, ltr: false },
    { label: "الدولة", value: c.value.country, ltr: false },
  ].filter((item) => !!item.value),
);

const records = computed(() =>
  [
    {
      icon: "pi-map-marker",
      label: "العنوان",
      value: c.value.address,
      ltr: false,
    },
    {
      icon: "pi-clock",
      label: "ساعات العمل",
      value: c.value.workingHours,
      ltr: false,
    },
    {
      icon: "pi-phone",
      label: "الهاتف",
      value: c.value.phone,
      ltr: true,
    },
    {
      icon: "pi-envelope",
      label: "البريد الإلكتروني",
      value: c.value.email,
      ltr: true,
    },
  ].filter((item) => !!item.value),
);

const whatsappUrl = computed(() => {
  const link = c.value.socialLinks?.whatsapp;

  if (link) return link;

  return c.value.whatsapp
    ? `https://wa.me/${digits(c.value.whatsapp).replace("+", "")}`
    : "";
});

const mapUrl = computed<string>(() => c.value.mapEmbedUrl || "");

/* ================================================
   API
================================================ */

async function loadCompanyInfo() {
  try {
    const [response, projectsResponse] = await Promise.all([
      getMethod(API_ENDPOINTS.PUBLIC.COMPANY_INFO),
      getMethod(API_ENDPOINTS.PUBLIC.PROJECTS),
    ]);

    if (response?.data) {
      company.value = response.data;
    }
    if (Array.isArray(projectsResponse?.data)) {
      projects.value = projectsResponse.data;
    }
  } catch (error) {
    console.error("Failed to load company information:", error);
  }
}

/* ================================================
   THREE.JS ARCHITECTURAL SCENE
================================================ */

let renderer: THREE.WebGLRenderer | null = null;
let scene: THREE.Scene | null = null;
let camera: THREE.PerspectiveCamera | null = null;

let buildingGroup: THREE.Group | null = null;
let particles: THREE.Points | null = null;

let animationFrame = 0;

let resizeObserver: ResizeObserver | null = null;
let visibilityObserver: IntersectionObserver | null = null;

let isHeroVisible = true;
let elapsed = 0;

// Keep the horizontal base offset separate so the floating animation
// does not fight with the resize-driven repositioning.
let buildingBaseX = 0;
let buildingBaseZ = 0;

function getHorizontalOffset(width: number): number {
  return width < 768 ? -2.0 : -4.0;
}

function applyBuildingOffset(width: number) {
  if (!buildingGroup || !camera) return;

  const right = new THREE.Vector3(1, 0, 0).applyQuaternion(
    camera.quaternion,
  );

  const offset = getHorizontalOffset(width);

  buildingBaseX = right.x * offset;
  buildingBaseZ = right.z * offset;

  buildingGroup.position.x = buildingBaseX;
  buildingGroup.position.z = buildingBaseZ;
}

function disposeThreeScene() {
  cancelAnimationFrame(animationFrame);

  resizeObserver?.disconnect();
  visibilityObserver?.disconnect();

  resizeObserver = null;
  visibilityObserver = null;

  if (scene) {
    const geometries = new Set<THREE.BufferGeometry>();
    const materials = new Set<THREE.Material>();

    scene.traverse((object) => {
      const drawable = object as THREE.Mesh;

      if (drawable.geometry) {
        geometries.add(drawable.geometry);
      }

      if (drawable.material) {
        const objectMaterials = Array.isArray(drawable.material)
          ? drawable.material
          : [drawable.material];

        objectMaterials.forEach((material) => {
          materials.add(material);
        });
      }
    });

    geometries.forEach((geometry) => geometry.dispose());
    materials.forEach((material) => material.dispose());
  }

  renderer?.dispose();

  renderer = null;
  scene = null;
  camera = null;
  buildingGroup = null;
  particles = null;
}

function initHeroScene() {
  const canvas = heroCanvas.value;
  const parent = canvas?.parentElement;

  if (!canvas || !parent) return;

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return;
  }

  try {
    const width = parent.clientWidth;
    const height = parent.clientHeight;

    if (!width || !height) return;

    scene = new THREE.Scene();

    camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(7, 5, 11);
    camera.lookAt(0, 1.7, 0);

    renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true,
      powerPreference: "low-power",
    });

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);

    /* --------------------------------
       Architectural building group
    -------------------------------- */

    buildingGroup = new THREE.Group();

    const buildingGeometry = new THREE.BoxGeometry(4.2, 5.5, 3.2);
    const buildingEdges = new THREE.EdgesGeometry(buildingGeometry);

    const buildingMaterial = new THREE.LineBasicMaterial({
      color: 0x42b9ed,
      transparent: true,
      opacity: 0.52,
    });

    const building = new THREE.LineSegments(buildingEdges, buildingMaterial);
    building.position.y = 2.8;
    buildingGroup.add(building);

    /* --------------------------------
       Structural floor lines
    -------------------------------- */

    const floorMaterial = new THREE.LineBasicMaterial({
      color: 0x75d0f5,
      transparent: true,
      opacity: 0.3,
    });

    for (let index = 1; index <= 5; index++) {
      const y = index * 0.9;
      const floorGeometry = new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(-2.1, y, 1.61),
        new THREE.Vector3(2.1, y, 1.61),
      ]);
      buildingGroup.add(new THREE.LineSegments(floorGeometry, floorMaterial));
    }

    /* --------------------------------
       Vertical structural divisions
    -------------------------------- */

    const structuralMaterial = new THREE.LineBasicMaterial({
      color: 0x2aa9e3,
      transparent: true,
      opacity: 0.2,
    });

    [-1.05, 0, 1.05].forEach((x) => {
      const geometry = new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(x, 0, 1.615),
        new THREE.Vector3(x, 5.5, 1.615),
      ]);
      buildingGroup?.add(new THREE.LineSegments(geometry, structuralMaterial));
    });

    /* --------------------------------
       Floating architectural points
    -------------------------------- */

    const pointPositions = [
      [-2.1, 5.5, 1.6],
      [2.1, 5.5, 1.6],
      [-2.1, 0.1, 1.6],
      [2.1, 0.1, 1.6],
      [2.1, 2.8, -1.6],
      [-2.1, 2.8, -1.6],
    ];

    const pointsGeometry = new THREE.BufferGeometry();
    pointsGeometry.setFromPoints(
      pointPositions.map(([x, y, z]) => new THREE.Vector3(x, y, z)),
    );

    const pointsMaterial = new THREE.PointsMaterial({
      color: 0x75d0f5,
      size: 0.085,
      transparent: true,
      opacity: 0.95,
      sizeAttenuation: true,
    });

    buildingGroup.add(new THREE.Points(pointsGeometry, pointsMaterial));

    /* --------------------------------
       Ground grid
    -------------------------------- */

    const grid = new THREE.GridHelper(22, 32, 0x2aa9e3, 0x315363);
    grid.position.y = -0.03;

    const gridMaterials = Array.isArray(grid.material)
      ? grid.material
      : [grid.material];

    gridMaterials.forEach((material) => {
      material.transparent = true;
      material.opacity = 0.14;
    });

    /* --------------------------------
       Decorative floating particles
    -------------------------------- */

    const particlePositions: number[] = [];

    for (let i = 0; i < 90; i++) {
      particlePositions.push(
        (Math.random() - 0.5) * 14,
        Math.random() * 8,
        (Math.random() - 0.5) * 7,
      );
    }

    const particleGeometry = new THREE.BufferGeometry();
    particleGeometry.setAttribute(
      "position",
      new THREE.Float32BufferAttribute(particlePositions, 3),
    );

    const particleMaterial = new THREE.PointsMaterial({
      color: 0x75d0f5,
      size: 0.025,
      transparent: true,
      opacity: 0.45,
    });

    particles = new THREE.Points(particleGeometry, particleMaterial);

    scene.add(grid);
    scene.add(buildingGroup);
    scene.add(particles);
    scene.add(new THREE.AmbientLight(0xffffff, 1));

    // Apply initial horizontal offset (negative = screen left in this setup).
    applyBuildingOffset(width);

    /* --------------------------------
       Visibility and resizing
    -------------------------------- */

    visibilityObserver = new IntersectionObserver(([entry]) => {
      isHeroVisible = !!entry?.isIntersecting;
    });
    visibilityObserver.observe(parent);

    resizeObserver = new ResizeObserver(() => {
      if (!renderer || !camera || !parent) return;

      const newWidth = parent.clientWidth;
      const newHeight = parent.clientHeight;

      if (!newWidth || !newHeight) return;

      camera.aspect = newWidth / newHeight;
      camera.updateProjectionMatrix();

      renderer.setSize(newWidth, newHeight);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));

      applyBuildingOffset(newWidth);
    });
    resizeObserver.observe(parent);

    /* --------------------------------
       Animation loop
    -------------------------------- */

    const animate = () => {
      animationFrame = requestAnimationFrame(animate);

      if (!renderer || !scene || !camera || !isHeroVisible) return;
      if (document.hidden) return;

      elapsed += 0.008;

      if (buildingGroup) {
        buildingGroup.rotation.y = Math.sin(elapsed * 0.5) * 0.045;
        // Keep x/z offset intact; only float on Y.
        buildingGroup.position.y = Math.sin(elapsed * 0.7) * 0.04;
      }

      if (particles) {
        particles.rotation.y += 0.00025;
      }

      renderer.render(scene, camera);
    };

    animate();
  } catch (error) {
    console.warn(
      "Three.js architectural background initialization failed:",
      error,
    );
    disposeThreeScene();
  }
}

/* ================================================
   VALUES THREE.JS ARCHITECTURAL BACKGROUND
================================================ */

let valuesRenderer: THREE.WebGLRenderer | null = null;
let valuesScene: THREE.Scene | null = null;
let valuesCamera: THREE.PerspectiveCamera | null = null;
let valuesStructureGroup: THREE.Group | null = null;
let valuesParticles: THREE.Points | null = null;
let valuesAnimationFrame = 0;
let valuesResizeObserver: ResizeObserver | null = null;
let valuesVisibilityObserver: IntersectionObserver | null = null;
let isValuesVisible = false;
let valuesElapsed = 0;

function disposeValuesScene() {
  cancelAnimationFrame(valuesAnimationFrame);

  valuesResizeObserver?.disconnect();
  valuesVisibilityObserver?.disconnect();

  valuesResizeObserver = null;
  valuesVisibilityObserver = null;

  if (valuesScene) {
    const geometries = new Set<THREE.BufferGeometry>();
    const materials = new Set<THREE.Material>();

    valuesScene.traverse((object) => {
      const drawable = object as THREE.Mesh;

      if (drawable.geometry) geometries.add(drawable.geometry);

      if (drawable.material) {
        const objectMaterials = Array.isArray(drawable.material)
          ? drawable.material
          : [drawable.material];

        objectMaterials.forEach((material) => materials.add(material));
      }
    });

    geometries.forEach((geometry) => geometry.dispose());
    materials.forEach((material) => material.dispose());
  }

  valuesRenderer?.dispose();

  valuesRenderer = null;
  valuesScene = null;
  valuesCamera = null;
  valuesStructureGroup = null;
  valuesParticles = null;
}

function initValuesScene() {
  const canvas = valuesCanvas.value;
  const section = valuesSection.value;

  if (!canvas || !section) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  try {
    const width = section.clientWidth;
    const height = section.clientHeight;

    if (!width || !height) return;

    valuesScene = new THREE.Scene();
    valuesCamera = new THREE.PerspectiveCamera(
      42,
      width / height,
      0.1,
      100,
    );
    valuesCamera.position.set(0, 0, 9);

    valuesRenderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true,
      powerPreference: "low-power",
    });

    valuesRenderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    valuesRenderer.setSize(width, height);
    valuesRenderer.setClearColor(0x000000, 0);

    // Repeating structural frames suggest columns and building foundations.
    valuesStructureGroup = new THREE.Group();

    const frameMaterial = new THREE.LineBasicMaterial({
      color: 0x2aa9e3,
      transparent: true,
      opacity: 0.19,
    });

    const accentMaterial = new THREE.LineBasicMaterial({
      color: 0x75d0f5,
      transparent: true,
      opacity: 0.12,
    });

    const columnPositions = [-4.8, -2.4, 0, 2.4, 4.8];

    columnPositions.forEach((x, index) => {
      const heightOffset = index % 2 === 0 ? 0.35 : -0.15;
      const geometry = new THREE.BoxGeometry(
        0.72,
        3.4 + heightOffset,
        0.72,
      );
      const edges = new THREE.EdgesGeometry(geometry);
      const frame = new THREE.LineSegments(edges, frameMaterial);

      frame.position.set(x, 0, -1.5);
      frame.rotation.y = Math.PI / 4;
      valuesStructureGroup?.add(frame);

      // Fine horizontal floor plates connect the vertical structures.
      const floorGeometry = new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(x - 0.5, -1.1, -1.05),
        new THREE.Vector3(x + 0.5, -1.1, -1.05),
        new THREE.Vector3(x + 0.5, 1.1, -1.05),
        new THREE.Vector3(x - 0.5, 1.1, -1.05),
        new THREE.Vector3(x - 0.5, -1.1, -1.05),
      ]);

      valuesStructureGroup?.add(
        new THREE.Line(floorGeometry, accentMaterial),
      );
    });

    valuesScene.add(valuesStructureGroup);

    // Small, restrained particles add depth without distracting from the copy.
    const particleCount = 85;
    const positions = new Float32Array(particleCount * 3);

    for (let index = 0; index < particleCount; index++) {
      positions[index * 3] = (Math.random() - 0.5) * 13;
      positions[index * 3 + 1] = (Math.random() - 0.5) * 5;
      positions[index * 3 + 2] = (Math.random() - 0.5) * 4;
    }

    const particleGeometry = new THREE.BufferGeometry();
    particleGeometry.setAttribute(
      "position",
      new THREE.BufferAttribute(positions, 3),
    );

    const particleMaterial = new THREE.PointsMaterial({
      color: 0x2aa9e3,
      size: 0.025,
      transparent: true,
      opacity: 0.42,
      sizeAttenuation: true,
    });

    valuesParticles = new THREE.Points(
      particleGeometry,
      particleMaterial,
    );
    valuesScene.add(valuesParticles);

    valuesVisibilityObserver = new IntersectionObserver(([entry]) => {
      isValuesVisible = !!entry?.isIntersecting;
    });
    valuesVisibilityObserver.observe(section);

    valuesResizeObserver = new ResizeObserver(() => {
      if (!valuesRenderer || !valuesCamera) return;

      const nextWidth = section.clientWidth;
      const nextHeight = section.clientHeight;

      if (!nextWidth || !nextHeight) return;

      valuesCamera.aspect = nextWidth / nextHeight;
      valuesCamera.updateProjectionMatrix();

      valuesRenderer.setSize(nextWidth, nextHeight);
      valuesRenderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    });
    valuesResizeObserver.observe(section);

    const animate = () => {
      valuesAnimationFrame = requestAnimationFrame(animate);

      if (!valuesRenderer || !valuesScene || !valuesCamera) return;
      if (!isValuesVisible || document.hidden) return;

      valuesElapsed += 0.008;

      if (valuesStructureGroup) {
        valuesStructureGroup.rotation.y =
          Math.sin(valuesElapsed * 0.35) * 0.035;
        valuesStructureGroup.position.y =
          Math.sin(valuesElapsed * 0.55) * 0.035;
      }

      if (valuesParticles) {
        valuesParticles.rotation.y += 0.00018;
      }

      valuesRenderer.render(valuesScene, valuesCamera);
    };

    animate();
  } catch (error) {
    console.warn("Values Three.js scene initialization failed:", error);
    disposeValuesScene();
  }
}

/* ================================================
   GSAP ANIMATIONS
================================================ */

let gsapContext: gsap.Context | null = null;
const valuesHoverCleanups: Array<() => void> = [];

function initAnimations() {
  const root = pageRoot.value;

  if (!root) return;

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return;
  }

  gsap.registerPlugin(ScrollTrigger);

  gsapContext = gsap.context(() => {
    /* --------------------------------
       Hero entrance (single source of truth)
    -------------------------------- */

    const heroTimeline = gsap.timeline({
      defaults: { ease: "power3.out" },
    });

    heroTimeline
      .fromTo(
        ".hero-eyebrow",
        { autoAlpha: 0, y: 20 },
        { autoAlpha: 1, y: 0, duration: 0.65 },
      )
      .fromTo(
        ".hero-title",
        { autoAlpha: 0, y: 45, filter: "blur(10px)" },
        { autoAlpha: 1, y: 0, filter: "blur(0px)", duration: 1 },
        "-=0.35",
      )
      .fromTo(
        ".hero-description",
        { autoAlpha: 0, y: 25 },
        { autoAlpha: 1, y: 0, duration: 0.8 },
        "-=0.5",
      )
      .fromTo(
        ".hero-btn",
        { autoAlpha: 0, y: 20 },
        { autoAlpha: 1, y: 0, duration: 0.65, stagger: 0.15 },
        "-=0.4",
      )
      .fromTo(
        ".hero-feature",
        { autoAlpha: 0, y: 15 },
        { autoAlpha: 1, y: 0, stagger: 0.12, duration: 0.5 },
        "-=0.3",
      );

    /* --------------------------------
       Hero background movement
    -------------------------------- */

    gsap.fromTo(
      ".hero-image",
      { scale: 1.12 },
      { scale: 1.02, duration: 2, ease: "power2.out" },
    );

    gsap.to(".hero-grid", {
      backgroundPosition: "70px 70px",
      duration: 15,
      ease: "none",
      repeat: -1,
    });

    /* --------------------------------
       Architectural SVG animations
    -------------------------------- */

    // Draw the main architectural lines.
    gsap.fromTo(
      root.querySelectorAll(".architecture-lines path"),
      {
        strokeDasharray: 1000,
        strokeDashoffset: 1000,
        autoAlpha: 0,
      },
      {
        strokeDashoffset: 0,
        autoAlpha: 1,
        duration: 2.2,
        stagger: 0.08,
        ease: "power2.inOut",
        delay: 0.2,
      },
    );

    // Secondary dashed geometry.
    gsap.fromTo(
      root.querySelectorAll(".architecture-secondary path"),
      { strokeDashoffset: 400, autoAlpha: 0 },
      {
        strokeDashoffset: 0,
        autoAlpha: 0.55,
        duration: 2.5,
        stagger: 0.2,
        ease: "power2.inOut",
        delay: 0.5,
      },
    );

    // Continuous architectural movement.
    gsap.to(root.querySelector(".architecture-svg"), {
      y: -12,
      rotation: 1.2,
      duration: 4,
      ease: "sine.inOut",
      repeat: -1,
      yoyo: true,
      transformOrigin: "50% 50%",
    });

    // Moving dashed lines.
    gsap.to(root.querySelectorAll(".architecture-secondary path"), {
      strokeDashoffset: -400,
      duration: 18,
      ease: "none",
      repeat: -1,
    });

    // Glowing anchor points.
    gsap.to(root.querySelectorAll(".architecture-points circle"), {
      opacity: 0.25,
      scale: 0.5,
      transformOrigin: "center",
      duration: 1.4,
      stagger: 0.25,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
    });

    /* --------------------------------
       Scroll reveal
    -------------------------------- */

    gsap.utils.toArray<HTMLElement>(".reveal-item").forEach((element) => {
      gsap.fromTo(
        element,
        { opacity: 0, y: 32 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: element,
            start: "top 88%",
            once: true,
          },
        },
      );
    });

    /* --------------------------------
       Values section: architectural reveal
    -------------------------------- */

    const valuesRoot = valuesSection.value;

    if (valuesRoot) {
      const valuesHeading = valuesRoot.querySelector(".values-heading-content");
      const valuesDescription = valuesRoot.querySelector(
        ".values-header .section-header-description",
      );
      const valueCards = valuesRoot.querySelectorAll<HTMLElement>(".value-card");
      const valuesNote = valuesRoot.querySelector(".values-note");

      const valuesTimeline = gsap.timeline({
        scrollTrigger: {
          trigger: valuesRoot,
          start: "top 76%",
          once: true,
        },
      });

      valuesTimeline
        .fromTo(
          valuesHeading,
          { autoAlpha: 0, y: 38 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.8,
            ease: "power3.out",
          },
        )
        .fromTo(
          valuesDescription,
          { autoAlpha: 0, y: 22 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.7,
            ease: "power3.out",
          },
          "-=0.45",
        )
        .fromTo(
          valueCards,
          {
            autoAlpha: 0,
            y: 65,
            rotateX: -10,
            scale: 0.96,
            transformPerspective: 1000,
            transformOrigin: "center bottom",
          },
          {
            autoAlpha: 1,
            y: 0,
            rotateX: 0,
            scale: 1,
            duration: 0.85,
            stagger: 0.12,
            ease: "power3.out",
          },
          "-=0.25",
        )
        .fromTo(
          valuesNote,
          { autoAlpha: 0, y: 18 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.65,
            ease: "power2.out",
          },
          "-=0.3",
        );

      // Use GSAP for the icon and underline details; CSS handles the card surface.
      valueCards.forEach((card) => {
        const icon = card.querySelector<HTMLElement>(".value-icon");
        const line = card.querySelector<HTMLElement>(".value-bottom-line");

        const onEnter = () => {
          gsap.to(icon, {
            rotation: 135,
            scale: 1.1,
            duration: 0.38,
            ease: "back.out(2)",
            overwrite: true,
          });

          gsap.to(line, {
            scaleX: 1,
            duration: 0.4,
            ease: "power2.out",
            overwrite: true,
          });
        };

        const onLeave = () => {
          gsap.to(icon, {
            rotation: 0,
            scale: 1,
            duration: 0.32,
            ease: "power2.out",
            overwrite: true,
          });

          gsap.to(line, {
            scaleX: 0.18,
            duration: 0.35,
            ease: "power2.out",
            overwrite: true,
          });
        };

        card.addEventListener("mouseenter", onEnter);
        card.addEventListener("mouseleave", onLeave);

        valuesHoverCleanups.push(() => {
          card.removeEventListener("mouseenter", onEnter);
          card.removeEventListener("mouseleave", onLeave);
        });
      });
    }

    /* --------------------------------
       Story image parallax
    -------------------------------- */

    gsap.to(".story-image-frame img", {
      yPercent: 7,
      ease: "none",
      scrollTrigger: {
        trigger: ".story-visual",
        start: "top bottom",
        end: "bottom top",
        scrub: 1,
      },
    });

    ScrollTrigger.refresh();
  }, root);
}

/* ================================================
   LIFECYCLE
================================================ */

onMounted(async () => {
  await loadCompanyInfo();
  await nextTick();

  initHeroScene();
  initValuesScene();
  initAnimations();
});

onBeforeUnmount(() => {
  valuesHoverCleanups.forEach((cleanup) => cleanup());
  valuesHoverCleanups.length = 0;

  gsapContext?.revert();
  gsapContext = null;

  disposeValuesScene();
  disposeThreeScene();
});
</script>

<style scoped>
/* ================================================
   DESIGN SYSTEM
================================================ */

.about-page {
  --brand-dark: #1f2a30;
  --brand-dark-soft: #2b3238;
  --brand-blue: #2aa9e3;
  --brand-blue-dark: #0f6f9e;
  --brand-light-blue: #75d0f5;
  --brand-muted: #c7d8e1;

  --text-dark: #25343c;
  --text-muted: #74828b;
  --border-color: #e4eaee;

  position: relative;
  width: 100%;
  max-width: 100%;
  overflow-x: clip;
  background: #f7f9fa;
  color: var(--text-dark);
  font-family: "Cairo", sans-serif;
}

.about-page *,
.about-page *::before,
.about-page *::after {
  box-sizing: border-box;
}

.about-page img {
  display: block;
  max-width: 100%;
}

.content-container {
  width: min(100% - 48px, 1450px);
  margin-inline: auto;
}

.section-space {
  padding-block: clamp(75px, 8vw, 120px);
}

/* ================================================
   SHARED TYPOGRAPHY
================================================ */

.section-kicker {
  display: flex;
  align-items: center;
  gap: 12px;
  color: var(--brand-blue-dark);
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.04em;
}

.section-kicker > span {
  width: 35px;
  height: 2px;
  flex: 0 0 auto;
  background: var(--brand-blue);
}

.light-kicker {
  color: var(--brand-light-blue);
}

.section-heading {
  margin: 18px 0 0;
  color: var(--brand-dark);
  font-size: clamp(28px, 3.3vw, 43px);
  font-weight: 800;
  line-height: 1.65;
  overflow-wrap: anywhere;
}

.section-description {
  margin: 20px 0 0;
  color: var(--text-muted);
  font-size: 15px;
  line-height: 2.2;
}

.section-header {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 35px;
  margin-bottom: 48px;
}

.section-header-description {
  max-width: 430px;
  margin: 0;
  color: var(--text-muted);
  font-size: 14px;
  line-height: 2.2;
}

/* ================================================
   BUTTONS
================================================ */

.btn-primary,
.btn-outline,
.btn-dark,
.btn-light {
  min-height: 54px;
  padding: 0 25px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 13px;
  border-radius: 7px;
  font-size: 13px;
  font-weight: 700;
  text-decoration: none;
  transition:
    background 0.3s ease,
    color 0.3s ease,
    border-color 0.3s ease,
    transform 0.3s ease,
    box-shadow 0.3s ease;
}

.btn-primary {
  color: white;
  background: var(--brand-blue-dark);
  border: 1px solid var(--brand-blue-dark);
  box-shadow: 0 8px 24px rgba(15, 111, 158, 0.2);
}

.btn-primary:hover {
  color: white;
  background: var(--brand-blue);
  border-color: var(--brand-blue);
  transform: translateY(-3px);
  box-shadow: 0 12px 28px rgba(42, 169, 227, 0.25);
}

.btn-outline {
  color: white;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.28);
  backdrop-filter: blur(12px);
}

.btn-outline:hover {
  color: white;
  background: rgba(255, 255, 255, 0.12);
  border-color: var(--brand-blue);
  transform: translateY(-3px);
}

.btn-dark {
  color: white;
  background: var(--brand-dark);
  border: 1px solid var(--brand-dark);
}

.btn-dark:hover {
  color: white;
  background: var(--brand-blue-dark);
  border-color: var(--brand-blue-dark);
  transform: translateY(-2px);
}

.btn-light {
  color: var(--brand-dark);
  background: white;
  border: 1px solid #dce5e9;
}

.btn-light:hover {
  color: var(--brand-blue-dark);
  border-color: var(--brand-blue);
  transform: translateY(-2px);
}

/* ================================================
   HERO
================================================ */

.hero-section {
  position: relative;
  width: 100%;
  min-height: 760px;
  height: min(900px, 100svh);
  display: flex;
  align-items: center;
  overflow: hidden;
  isolation: isolate;
  background: var(--brand-dark);
  color: white;
}

/* Full viewport background */

.hero-background {
  position: absolute;
  z-index: 0;
  inset: 0;
  width: 100%;
  height: 100%;
  overflow: hidden;
  pointer-events: none;
}

.hero-image {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  background-image:
    url("https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=2200&q=85");
  background-size: cover;
  background-position: center;
  opacity: 0.2;
  transform: scale(1.02);
}

.hero-overlay {
  position: absolute;
  inset: 0;
  background:
    linear-gradient(
      90deg,
      rgba(21, 35, 43, 0.55) 0%,
      rgba(23, 39, 47, 0.82) 42%,
      rgba(23, 36, 44, 0.98) 100%
    ),
    linear-gradient(
      0deg,
      rgba(20, 32, 39, 0.85) 0%,
      transparent 45%,
      rgba(20, 32, 39, 0.4) 100%
    );
}

.hero-canvas {
  position: absolute;
  z-index: 1;
  inset: 0;
  display: block;
  width: 100% !important;
  height: 100% !important;
  opacity: 0.9;
  pointer-events: none;
}

/* Architectural grid */

.hero-grid {
  position: absolute;
  inset: 0;
  opacity: 0.13;
  background-image:
    linear-gradient(rgba(255, 255, 255, 0.12) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255, 255, 255, 0.12) 1px, transparent 1px);
  background-size: 65px 65px;
  mask-image: linear-gradient(90deg, black 0%, transparent 95%);
}

/* Animated architectural SVG (LEFT) */

.hero-architecture {
  position: absolute;
  z-index: 2;
  top: 50%;
  left: 2%;
  width: min(46vw, 620px);
  height: min(46vw, 620px);
  transform: translateY(-50%);
  pointer-events: none;
  opacity: 0.85;
}

.architecture-svg {
  width: 100%;
  height: 100%;
  overflow: visible;
}

.architecture-lines path {
  stroke: url(#architectureGradient);
  stroke-width: 1.4;
  fill: none;
}

.architecture-secondary path {
  stroke: rgba(117, 208, 245, 0.35);
  stroke-width: 1;
  stroke-dasharray: 6 8;
  fill: none;
}

.architecture-points circle {
  fill: var(--brand-blue);
  filter: drop-shadow(0 0 6px rgba(42, 169, 227, 0.75));
}

.architecture-caption {
  position: absolute;
  bottom: 8%;
  left: 0;
  display: flex;
  align-items: center;
  gap: 14px;
  color: rgba(199, 216, 225, 0.45);
  font-size: 9px;
  letter-spacing: 0.18em;
  direction: ltr;
}

.architecture-caption span:first-child {
  padding-right: 14px;
  border-right: 1px solid rgba(42, 169, 227, 0.5);
}

/* Main hero container */

.hero-container {
  position: relative;
  z-index: 3;
  width: min(100%, 1600px);
  margin-inline: auto;
  padding: 45px 6%;
}

.hero-content {
  position: relative;
  z-index: 4;
  display: flex;
  justify-content: flex-start;
  width: 100%;
}

.hero-content-inner {
  width: 100%;
  max-width: 800px;
  margin-right: 0;
  margin-left: auto;
  text-align: right;
}

.hero-eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  padding: 11px 17px;
  margin-bottom: 24px;
  border: 1px solid rgba(42, 169, 227, 0.32);
  border-radius: 50px;
  background: rgba(42, 169, 227, 0.08);
  color: var(--brand-muted);
  font-size: 12px;
  font-weight: 600;
  backdrop-filter: blur(12px);
}

.eyebrow-dot {
  width: 8px;
  height: 8px;
  flex: 0 0 auto;
  border-radius: 50%;
  background: var(--brand-blue);
  box-shadow: 0 0 14px rgba(42, 169, 227, 0.8);
}

.hero-title {
  max-width: 800px;
  margin: 0;
  color: white;
  font-size: clamp(37px, 4.7vw, 68px);
  font-weight: 800;
  line-height: 1.48;
  letter-spacing: -1.5px;
}

.hero-title-highlight {
  color: var(--brand-light-blue);
}

.hero-description {
  max-width: 720px;
  margin: 23px 0 0;
  color: rgba(226, 235, 240, 0.72);
  font-size: clamp(14px, 1.2vw, 17px);
  line-height: 2.2;
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 13px;
  margin-top: 34px;
}

.hero-btn {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  min-height: 52px;
  padding: 0 24px;
  border-radius: 7px;
  font-size: 13px;
  font-weight: 700;
  text-decoration: none;
  transition:
    background 0.3s ease,
    color 0.3s ease,
    border-color 0.3s ease,
    transform 0.3s ease,
    box-shadow 0.3s ease;
}

.hero-btn-primary {
  color: white;
  background: var(--brand-blue-dark);
  border: 1px solid var(--brand-blue-dark);
  box-shadow: 0 8px 24px rgba(15, 111, 158, 0.28);
}

.hero-btn-primary:hover {
  color: white;
  background: var(--brand-blue);
  border-color: var(--brand-blue);
  transform: translateY(-3px);
  box-shadow: 0 12px 28px rgba(42, 169, 227, 0.32);
}

.hero-btn-outline {
  color: white;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.28);
  backdrop-filter: blur(12px);
}

.hero-btn-outline:hover {
  color: white;
  background: rgba(255, 255, 255, 0.12);
  border-color: var(--brand-blue);
  transform: translateY(-3px);
}

.hero-btn-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 15px;
}

.hero-features {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 23px;
  margin-top: 45px;
}

.hero-feature {
  display: flex;
  align-items: center;
  gap: 9px;
  color: rgba(226, 235, 240, 0.75);
  font-size: 11px;
  font-weight: 500;
}

.feature-icon {
  color: var(--brand-blue);
  font-size: 16px;
  line-height: 1;
}

/* Hero bottom label */

.hero-bottom-label {
  position: absolute;
  z-index: 5;
  bottom: 28px;
  left: 6%;
  right: 6%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  color: rgba(199, 216, 225, 0.42);
  font-size: 9px;
  letter-spacing: 0.18em;
  direction: ltr;
}

/* ================================================
   CREDENTIALS
================================================ */

.credentials-section {
  position: relative;
  z-index: 5;
  margin-top: -48px;
}

.credentials-card {
  display: grid;
  grid-template-columns: minmax(240px, 0.85fr) minmax(0, 2fr);
  overflow: hidden;
  border: 1px solid #e4eaee;
  border-radius: 10px;
  background: white;
  box-shadow: 0 22px 65px rgba(31, 42, 48, 0.11);
}

.credentials-intro {
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: center;
  min-width: 0;
  min-height: 180px;
  overflow: hidden;
  padding: 35px;
  background: var(--brand-dark);
  color: white;
}

.credentials-intro h2 {
  position: relative;
  margin: 20px 0 0;
  font-size: 21px;
  font-weight: 800;
  line-height: 1.8;
}

.credentials-intro p {
  position: relative;
  margin: 8px 0 0;
  color: var(--brand-muted);
  font-size: 11px;
  overflow-wrap: anywhere;
}

.credentials-decoration {
  position: absolute;
  top: -80px;
  left: -60px;
  width: 230px;
  height: 230px;
  border: 1px solid rgba(42, 169, 227, 0.22);
  border-radius: 50%;
}

.credentials-decoration::after {
  position: absolute;
  inset: 30px;
  border: 1px solid rgba(42, 169, 227, 0.18);
  border-radius: 50%;
  content: "";
}

.credentials-mark {
  position: absolute;
  left: 20px;
  bottom: -55px;
  color: rgba(255, 255, 255, 0.035);
  font-size: 180px;
  font-weight: 800;
  direction: ltr;
}

.credentials-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  margin: 0;
}

.credential-item {
  display: flex;
  flex-direction: column;
  justify-content: center;
  min-width: 0;
  min-height: 180px;
  padding: 25px 20px;
  border-inline-start: 1px solid #e9eef1;
  transition: background 0.25s ease;
}

.credential-item:hover {
  background: #f5f9fb;
}

.credential-item dt {
  color: #8b989f;
  font-size: 11px;
}

.credential-item dd {
  margin: 12px 0 0;
  color: var(--brand-dark);
  font-size: 14px;
  font-weight: 700;
  line-height: 1.8;
  overflow-wrap: anywhere;
}

.credential-line {
  width: 28px;
  height: 2px;
  margin-top: 15px;
  background: var(--brand-blue);
  transition: width 0.3s ease;
}

.credential-item:hover .credential-line {
  width: 48px;
}

/* ================================================
   STORY
================================================ */

.story-section {
  background: #f7f9fa;
}

.story-grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  align-items: center;
  gap: clamp(45px, 7vw, 100px);
}

.story-content {
  min-width: 0;
}

.story-content .section-heading {
  max-width: 700px;
}

.story-highlights {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 15px;
  margin-top: 28px;
  padding-block: 22px;
  border-block: 1px solid var(--border-color);
}

.story-highlight {
  display: flex;
  align-items: center;
  gap: 12px;
  color: var(--brand-dark);
  font-size: 13px;
  font-weight: 700;
}

.highlight-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 42px;
  height: 42px;
  flex: 0 0 auto;
  border-radius: 8px;
  background: #e9f5fb;
  color: var(--brand-blue-dark);
  font-size: 17px;
}

.story-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 28px;
}

.story-visual {
  position: relative;
  min-width: 0;
  padding: 12px;
}

.story-image-frame {
  position: relative;
  overflow: hidden;
  border-radius: 10px;
  background: var(--brand-dark);
  box-shadow: 0 28px 65px rgba(31, 42, 48, 0.15);
}

.story-image-frame img {
  width: 100%;
  height: clamp(350px, 42vw, 530px);
  object-fit: cover;
}

.story-image-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(0deg, rgba(31, 42, 48, 0.75), transparent 55%);
}

.story-image-caption {
  position: absolute;
  right: 25px;
  bottom: 25px;
  display: flex;
  align-items: center;
  gap: 12px;
  color: white;
  font-size: 13px;
  font-weight: 700;
}

.story-image-caption span {
  width: 4px;
  height: 34px;
  background: var(--brand-blue);
}

.experience-card {
  position: absolute;
  right: 28px;
  bottom: -20px;
  display: flex;
  align-items: center;
  gap: 18px;
  max-width: calc(100% - 55px);
  padding: 18px 24px;
  border-radius: 8px;
  background: var(--brand-dark);
  color: white;
  box-shadow: 0 14px 35px rgba(31, 42, 48, 0.2);
}

.experience-card strong {
  color: var(--brand-blue);
  font-size: 43px;
  font-weight: 800;
  line-height: 1;
}

.experience-card span {
  color: var(--brand-muted);
  font-size: 11px;
  font-weight: 600;
  line-height: 1.9;
}

.story-corner {
  position: absolute;
  z-index: -1;
  width: 90px;
  height: 90px;
  border-color: var(--brand-blue);
  border-style: solid;
}

.story-corner-top {
  top: 0;
  left: 0;
  border-width: 2px 0 0 2px;
}

.story-corner-bottom {
  right: 0;
  bottom: 0;
  border-width: 0 2px 2px 0;
}

/* ================================================
   VISION & MISSION
================================================ */

.pillars-section {
  background: white;
}

.pillars-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 20px;
}

.pillar-card {
  position: relative;
  min-width: 0;
  min-height: 340px;
  overflow: hidden;
  padding: clamp(28px, 4vw, 48px);
  border: 1px solid #e3e9ed;
  border-radius: 10px;
  background: #f7f9fa;
  color: var(--brand-dark);
  transition:
    transform 0.3s ease,
    box-shadow 0.3s ease;
}

.pillar-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 20px 45px rgba(31, 42, 48, 0.1);
}

.pillar-card-dark {
  border-color: var(--brand-dark);
  background: var(--brand-dark);
  color: white;
}

.pillar-number {
  position: absolute;
  top: -12px;
  left: 20px;
  color: rgba(42, 169, 227, 0.08);
  font-size: 150px;
  font-weight: 800;
  line-height: 1;
  direction: ltr;
  pointer-events: none;
}

.pillar-card-dark .pillar-number {
  color: rgba(255, 255, 255, 0.045);
}

.pillar-icon {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 58px;
  height: 58px;
  border-radius: 9px;
  background: rgba(42, 169, 227, 0.12);
  color: var(--brand-blue-dark);
  font-size: 22px;
}

.pillar-card-dark .pillar-icon {
  color: var(--brand-light-blue);
}

.pillar-label {
  position: relative;
  display: block;
  margin-top: 28px;
  color: var(--brand-blue-dark);
  font-size: 12px;
  font-weight: 700;
}

.pillar-card-dark .pillar-label {
  color: var(--brand-light-blue);
}

.pillar-card h3 {
  position: relative;
  margin: 10px 0 0;
  font-size: 25px;
  font-weight: 800;
  line-height: 1.7;
}

.pillar-card p {
  position: relative;
  margin: 18px 0 0;
  color: #74818a;
  font-size: 14px;
  line-height: 2.2;
}

.pillar-card-dark p {
  color: var(--brand-muted);
}

.pillar-line {
  display: block;
  width: 45px;
  height: 2px;
  margin-top: 28px;
  background: var(--brand-blue);
  transition: width 0.3s ease;
}

.pillar-card:hover .pillar-line {
  width: 85px;
}

/* ================================================
   VALUES — ARCHITECTURAL FOUNDATION
================================================ */

.values-section {
  position: relative;
  isolation: isolate;
  overflow: hidden;
  background: linear-gradient(135deg, rgba(255, 255, 255, 0.94), rgba(239, 245, 248, 0.96));
}

.values-3d-background {
  position: absolute;
  z-index: -1;
  inset: 0;
  overflow: hidden;
  pointer-events: none;
  opacity: 0.85;
}

.values-canvas {
  display: block;
  width: 100%;
  height: 100%;
}

.values-glow {
  position: absolute;
  z-index: -1;
  width: 360px;
  height: 360px;
  border-radius: 50%;
  filter: blur(105px);
  pointer-events: none;
  opacity: 0.12;
}

.values-glow-one {
  top: 2%;
  right: -190px;
  background: var(--brand-blue);
}

.values-glow-two {
  bottom: -12%;
  left: -190px;
  background: #7b9eaf;
}

.values-content {
  position: relative;
  z-index: 1;
}

.values-header {
  align-items: flex-end;
  margin-bottom: 58px;
}

.values-heading-content {
  max-width: 680px;
}

.values-heading-content .section-heading {
  margin-top: 15px;
}

.values-heading-accent {
  position: relative;
  display: inline-block;
  color: var(--brand-blue-dark);
}

.values-header .section-header-description {
  max-width: 390px;
  margin-bottom: 5px;
}

.values-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 20px;
  perspective: 1200px;
}

.value-card {
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  min-width: 0;
  min-height: 245px;
  overflow: hidden;
  padding: 28px;
  border: 1px solid rgba(42, 169, 227, 0.16);
  border-radius: 7px;
  background: rgba(255, 255, 255, 0.88);
  box-shadow: 0 12px 35px rgba(31, 42, 48, 0.035), inset 0 1px 0 rgba(255, 255, 255, 0.95);
  transform-style: preserve-3d;
  transition: transform 0.35s ease, border-color 0.35s ease, background 0.35s ease, box-shadow 0.35s ease;
  cursor: default;
}

.value-card::before {
  position: absolute;
  top: 0;
  right: 0;
  width: 0;
  height: 2px;
  background: var(--brand-blue);
  content: "";
  transition: width 0.45s ease;
}

.value-card:hover {
  transform: translateY(-9px);
  border-color: rgba(42, 169, 227, 0.5);
  background: #fff;
  box-shadow: 0 22px 48px rgba(31, 42, 48, 0.09);
}

.value-card:hover::before {
  width: 100%;
}

.value-card-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.value-number {
  color: rgba(15, 111, 158, 0.28);
  font-size: 43px;
  font-weight: 300;
  line-height: 1;
  direction: ltr;
  transition: color 0.35s ease;
}

.value-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  flex: 0 0 auto;
  border: 1px solid rgba(42, 169, 227, 0.24);
  border-radius: 50%;
  background: rgba(42, 169, 227, 0.07);
  color: var(--brand-blue-dark);
  font-size: 14px;
  transition: color 0.3s ease, background 0.3s ease, border-color 0.3s ease;
}

.value-card:hover .value-icon {
  border-color: var(--brand-blue-dark);
  background: var(--brand-blue-dark);
  color: white;
}

.value-card-content {
  margin-top: 35px;
}

.value-card-index {
  display: block;
  margin-bottom: 11px;
  color: #a0abb1;
  font-size: 9px;
  font-weight: 700;
  letter-spacing: 1.8px;
  text-align: right;
  direction: ltr;
}

.value-card-content p {
  margin: 0;
  color: var(--brand-dark);
  font-size: 15px;
  font-weight: 700;
  line-height: 2;
  overflow-wrap: anywhere;
  transition: color 0.3s ease;
}

.value-card:hover .value-number {
  color: var(--brand-blue-dark);
}

.value-bottom-line {
  position: absolute;
  right: 0;
  bottom: 0;
  width: 100%;
  height: 3px;
  background: var(--brand-blue);
  transform: scaleX(0.18);
  transform-origin: right center;
}

.values-note {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 22px;
  margin-top: 48px;
}

.values-note-line {
  width: min(16%, 170px);
  height: 1px;
  background: linear-gradient(to left, rgba(42, 169, 227, 0.48), rgba(42, 169, 227, 0.04));
}

.values-note-content {
  display: flex;
  align-items: center;
  gap: 12px;
}

.values-note-content i {
  color: var(--brand-blue-dark);
  font-size: 16px;
}

.values-note-content p {
  margin: 0;
  color: var(--brand-dark);
  font-size: 12px;
  font-weight: 700;
  line-height: 1.8;
}

@media (prefers-reduced-motion: reduce) {
  .values-canvas {
    display: none;
  }

  .value-card {
    transform: none !important;
  }
}

/* ================================================
   STATISTICS
================================================ */

.statistics-section {
  position: relative;
  isolation: isolate;
  overflow: hidden;
  background: var(--brand-dark);
  color: white;
}

.statistics-decoration {
  position: absolute;
  z-index: -1;
  top: -200px;
  left: -100px;
  width: 450px;
  height: 450px;
  border-radius: 50%;
  background: rgba(42, 169, 227, 0.1);
  filter: blur(100px);
}

.statistics-grid-bg,
.cta-grid-bg {
  position: absolute;
  z-index: -1;
  inset: 0;
  opacity: 0.07;
  background-image:
    linear-gradient(rgba(255, 255, 255, 0.15) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255, 255, 255, 0.15) 1px, transparent 1px);
  background-size: 55px 55px;
  pointer-events: none;
}

.statistics-header .section-heading {
  color: white;
}

.statistics-header .section-header-description {
  color: rgba(199, 216, 225, 0.7);
}

.statistics-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
}

.stat-item {
  min-width: 0;
  padding: 15px 30px;
  border-inline-start: 1px solid rgba(255, 255, 255, 0.12);
  text-align: right;
}

.stat-item:first-child {
  border-inline-start: 0;
}

.stat-item strong {
  display: block;
  color: white;
  font-size: clamp(40px, 5vw, 68px);
  font-weight: 800;
  line-height: 1.2;
  transition: color 0.25s ease;
}

.stat-item:hover strong {
  color: var(--brand-light-blue);
}

.stat-line {
  display: block;
  width: 38px;
  height: 3px;
  margin-top: 20px;
  background: var(--brand-blue);
  transition: width 0.25s ease;
}

.stat-item:hover .stat-line {
  width: 65px;
}

.stat-item p {
  margin: 17px 0 0;
  color: var(--brand-muted);
  font-size: 13px;
  line-height: 2;
}

/* ================================================
   OFFICIAL INFORMATION
================================================ */

.official-section {
  background: #f7f9fa;
}

.official-grid {
  display: grid;
  grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.1fr);
  align-items: stretch;
  gap: clamp(35px, 5vw, 70px);
}

.official-content {
  min-width: 0;
}

.records-list {
  overflow: hidden;
  margin: 30px 0 0;
  border: 1px solid var(--border-color);
  border-radius: 9px;
  background: white;
  box-shadow: 0 10px 30px rgba(31, 42, 48, 0.04);
}

.record-item {
  display: flex;
  align-items: center;
  gap: 15px;
  min-width: 0;
  padding: 17px 20px;
  border-bottom: 1px solid #edf1f4;
  transition: background 0.2s ease;
}

.record-item:last-child {
  border-bottom: 0;
}

.record-item:hover {
  background: #f7fafc;
}

.record-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  flex: 0 0 auto;
  border-radius: 8px;
  background: #eaf6fc;
  color: var(--brand-blue-dark);
  font-size: 17px;
}

.record-content {
  min-width: 0;
  flex: 1;
}

.record-content dt {
  color: #87949d;
  font-size: 11px;
}

.record-content dd {
  margin: 5px 0 0;
  color: var(--brand-dark);
  font-size: 13px;
  font-weight: 700;
  line-height: 1.8;
  overflow-wrap: anywhere;
}

.official-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 22px;
}

.map-wrapper {
  position: relative;
  min-width: 0;
  min-height: 480px;
  overflow: hidden;
  border: 1px solid #dce6eb;
  border-radius: 10px;
  background: #e5edf2;
  box-shadow: 0 20px 55px rgba(31, 42, 48, 0.1);
}

.map-wrapper iframe {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  border: 0;
}

/* ================================================
   FINAL CTA
================================================ */

.cta-section {
  position: relative;
  isolation: isolate;
  overflow: hidden;
  padding-block: clamp(75px, 8vw, 115px);
  background: var(--brand-dark);
  color: white;
}

.cta-section::before {
  position: absolute;
  top: 0;
  right: 0;
  left: 0;
  height: 2px;
  background: linear-gradient(90deg, transparent, var(--brand-blue), transparent);
  content: "";
}

.cta-glow {
  position: absolute;
  z-index: -1;
  right: 30%;
  bottom: -220px;
  width: 420px;
  height: 420px;
  border-radius: 50%;
  background: rgba(15, 111, 158, 0.2);
  filter: blur(100px);
}

.cta-content {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 45px;
}

.cta-text {
  max-width: 760px;
  min-width: 0;
}

.cta-text h2 {
  margin: 22px 0 0;
  color: white;
  font-size: clamp(28px, 3.5vw, 43px);
  font-weight: 800;
  line-height: 1.7;
  overflow-wrap: anywhere;
}

.cta-text p {
  max-width: 650px;
  margin: 18px 0 0;
  color: var(--brand-muted);
  font-size: 14px;
  line-height: 2.2;
}

.cta-button {
  flex: 0 0 auto;
}

/* ================================================
   RESPONSIVE
================================================ */

@media (max-width: 1100px) {
  .credentials-card {
    grid-template-columns: 1fr;
  }

  .credentials-grid {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }

  .values-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .story-grid {
    gap: 45px;
  }

  .stat-item {
    padding-inline: 20px;
  }

  .hero-container {
    padding-inline: 5%;
  }

  .hero-title {
    font-size: clamp(36px, 5vw, 56px);
  }

  .hero-architecture {
    width: min(50vw, 560px);
    height: min(50vw, 560px);
    left: 0;
    opacity: 0.6;
  }
}

@media (max-width: 850px) {
  .hero-section {
    min-height: 760px;
    height: auto;
  }

  .hero-content-inner {
    max-width: 650px;
  }

  .hero-architecture {
    width: 420px;
    height: 420px;
    top: 38%;
    opacity: 0.4;
  }

  .story-grid,
  .official-grid {
    grid-template-columns: 1fr;
  }

  .story-visual {
    max-width: 650px;
    margin-inline: auto;
  }

  .map-wrapper {
    min-height: 400px;
  }

  .section-header {
    align-items: flex-start;
    flex-direction: column;
    gap: 14px;
  }

  .section-header-description {
    max-width: 600px;
  }

  .cta-content {
    align-items: flex-start;
    flex-direction: column;
  }
}

@media (max-width: 640px) {
  .content-container {
    width: calc(100% - 32px);
  }

  .section-space {
    padding-block: 65px;
  }

  .hero-section {
    min-height: 790px;
    height: auto;
  }

  .hero-container {
    width: 100%;
    padding: 25px 20px 85px;
  }

  .hero-architecture {
    width: 360px;
    height: 360px;
    top: 30%;
    left: 50%;
    transform: translate(-50%, -50%);
    opacity: 0.28;
  }

  .architecture-caption {
    display: none;
  }

  .hero-content {
    padding-top: 75px;
  }

  .hero-content-inner {
    max-width: 100%;
  }

  .hero-title {
    font-size: clamp(33px, 9vw, 44px);
    line-height: 1.55;
    letter-spacing: -0.7px;
  }

  .hero-description {
    font-size: 13px;
    line-height: 2.1;
  }

  .hero-actions {
    flex-direction: column;
    align-items: stretch;
    gap: 10px;
    margin-top: 27px;
  }

  .hero-actions > a {
    width: 100%;
  }

  .hero-features {
    align-items: flex-start;
    flex-direction: column;
    gap: 15px;
    margin-top: 30px;
  }

  .hero-feature {
    font-size: 11px;
  }

  .hero-bottom-label {
    bottom: 20px;
    left: 20px;
    right: 20px;
    font-size: 8px;
  }

  .credentials-section {
    margin-top: -35px;
  }

  .credentials-intro {
    min-height: 155px;
    padding: 25px;
  }

  .credentials-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .credential-item {
    min-height: 125px;
    padding: 18px 14px;
  }

  .story-grid {
    gap: 45px;
  }

  .story-highlights {
    gap: 10px;
  }

  .story-highlight {
    gap: 8px;
    font-size: 11px;
  }

  .highlight-icon {
    width: 36px;
    height: 36px;
    font-size: 15px;
  }

  .story-actions > a {
    flex: 1 1 auto;
    padding-inline: 15px;
    font-size: 12px;
  }

  .story-visual {
    padding: 8px;
  }

  .story-image-frame img {
    height: 350px;
  }

  .experience-card {
    right: 16px;
    bottom: -25px;
    gap: 12px;
    padding: 14px 17px;
  }

  .experience-card strong {
    font-size: 36px;
  }

  .experience-card span {
    font-size: 10px;
  }

  .pillars-grid {
    grid-template-columns: 1fr;
  }

  .pillar-card {
    min-height: 300px;
    padding: 28px;
  }

  .values-header {
    margin-bottom: 35px;
  }

  .values-grid {
    grid-template-columns: 1fr;
    gap: 13px;
  }

  .value-card {
    min-height: 190px;
    padding: 22px;
  }

  .value-number {
    font-size: 36px;
  }

  .value-card-content p {
    font-size: 13px;
  }

  .values-note {
    gap: 10px;
    margin-top: 35px;
  }

  .values-note-line {
    width: 25px;
  }

  .values-note-content p {
    font-size: 10px;
  }

  .statistics-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    row-gap: 35px;
  }

  .stat-item {
    padding: 10px 15px;
    border-inline-start: 0;
  }

  .stat-item:nth-child(odd) {
    border-inline-start: 1px solid rgba(255, 255, 255, 0.12);
  }

  .stat-item strong {
    font-size: 43px;
  }

  .stat-item p {
    font-size: 11px;
  }

  .record-item {
    padding: 15px;
  }

  .map-wrapper {
    min-height: 330px;
  }

  .official-actions > a {
    flex: 1 1 auto;
  }

  .cta-content {
    gap: 28px;
  }

  .cta-button {
    width: 100%;
  }
}

@media (max-width: 380px) {
  .hero-title {
    font-size: 30px;
  }

  .value-card {
    min-height: 170px;
  }

  .story-highlights {
    grid-template-columns: 1fr;
  }
}

/* ================================================
   ACCESSIBILITY
================================================ */

@media (prefers-reduced-motion: reduce) {
  .about-page *,
  .about-page *::before,
  .about-page *::after {
    scroll-behavior: auto !important;
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
</style>