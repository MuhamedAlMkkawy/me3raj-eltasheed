
<template>
  <main ref="root" dir="rtl" class="projects-page relative w-full font-body text-[#14202A]">

    <!-- HERO: FULL WIDTH -->
    <section class="hero-section relative isolate w-full overflow-hidden">
      <div class="blueprint absolute inset-0 -z-10 pointer-events-none"></div>
      <div class="hero-overlay absolute inset-0 -z-10 pointer-events-none"></div>

      <div class="hero-container w-full px-5 sm:px-8 lg:px-12 2xl:px-16">
        <nav class="flex items-center gap-2 pt-7 text-xs text-[#9FB6C4]" aria-label="breadcrumb">
          <NuxtLink to="/" class="hover:text-[#2AA9E3]">الرئيسية</NuxtLink>
          <i class="pi pi-angle-left text-[9px]"></i>
          <span class="font-bold text-[#2AA9E3]">مشاريعنا</span>
        </nav>

        <div class="hero-content grid items-center gap-12 py-16 lg:grid-cols-2 lg:py-24">
          <div class="hero-copy min-w-0">
            <span class="hero-eyebrow">
              <span class="hero-dot"></span>
              معراج التشييد للمقاولات العامة
            </span>

            <h1 data-hero class="mt-7 font-heading text-4xl font-bold leading-[1.6] text-white sm:text-5xl xl:text-6xl">
              مبانٍ نفخر بها،
              <span class="mt-2 block text-[#2AA9E3]">
                وأعمال تتحدث عنا
              </span>
            </h1>

            <p data-hero class="mt-6 max-w-2xl text-sm leading-8 text-[#B7CAD6] sm:text-base">
              استعرض نخبة من المشاريع المتنوعة التي نفذتها معراج التشييد بأعلى
              معايير الإتقان والجودة عبر مختلف مناطق المملكة.
            </p>

            <div class="mt-9 flex flex-wrap gap-3">
              <NuxtLink to="#portfolio" class="hero-primary-btn">
                استكشف مشاريعنا
                <i class="pi pi-arrow-left"></i>
              </NuxtLink>

              <NuxtLink to="/contact" class="hero-secondary-btn">
                تواصل معنا
                <i class="pi pi-phone"></i>
              </NuxtLink>
            </div>

            <div class="mt-12 flex flex-wrap gap-x-8 gap-y-4 border-t border-white/15 pt-7">
              <div class="hero-feature">
                <i class="pi pi-verified"></i>
                جودة بمعايير موثوقة
              </div>
              <div class="hero-feature">
                <i class="pi pi-building"></i>
                خبرة في قطاع الإنشاءات
              </div>
              <div class="hero-feature">
                <i class="pi pi-shield"></i>
                الالتزام في التنفيذ
              </div>
            </div>
          </div>

          <!-- Architectural drawing -->
          <div class="hero-visual relative isolate hidden overflow-hidden border border-[#2AA9E3]/25 lg:flex">
            <img
              :src="demoProjectImage('riyadh-commercial-tower')"
              alt=""
              aria-hidden="true"
              class="absolute inset-0 h-full w-full object-cover opacity-30"
            />
            <svg
              data-draw
              viewBox="0 0 500 380"
              class="relative z-10 w-full"
              fill="none"
              stroke="#2AA9E3"
              stroke-width="1.2"
              aria-hidden="true"
            >
              <path d="M65 320V130H175V320M195 320V55H335V320M355 320V100H445V320" />
              <path d="M230 55V25H300V55" />
              <path d="M65 190H175M65 255H175M120 130V320M195 110H335M195 170H335M195 230H335M265 55V320M355 165H445M355 230H445M400 100V320" opacity=".35" />
              <path d="M20 320H480" stroke="#75D0F5" stroke-width="2" />
              <path d="M65 350H445M65 340V360M175 340V360M335 340V360M445 340V360" opacity=".5" />
              <path d="M65 130L120 90L175 130M195 55L265 15L335 55M355 100L400 70L445 100" opacity=".5" />
            </svg>
          </div>
        </div>

        <!-- FULL WIDTH STATISTICS -->
        <dl class="stats-bar grid grid-cols-2 gap-px border border-[#2AA9E3]/50 bg-[#2AA9E3]/40 lg:grid-cols-4">
          <div
            v-for="(stat, index) in stats"
            :key="stat.label"
            data-stat
            class="stat-card"
          >
            <span class="stat-index">0{{ index + 1 }}</span>
            <dd class="font-heading text-3xl font-bold text-white sm:text-4xl">
              <bdi>{{ loading ? "—" : stat.value }}</bdi>
            </dd>
            <dt>{{ stat.label }}</dt>
            <span class="stat-accent"></span>
          </div>
        </dl>
      </div>

      <div class="hero-bottom-line"></div>
    </section>

    <!-- PORTFOLIO: FULL WIDTH -->
    <section id="portfolio" class="portfolio-section w-full py-16 sm:py-24">
      <div class="portfolio-container w-full px-5 sm:px-8 lg:px-12 2xl:px-16">

        <!-- Section heading -->
        <div class="portfolio-heading mb-12 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <span class="section-kicker">
              <span></span>
              سجل إنجازاتنا
            </span>
            <h2 class="mt-4 font-heading text-3xl font-bold sm:text-4xl">
              مشاريعنا وأعمالنا
            </h2>
            <p class="mt-3 max-w-2xl text-sm leading-8 text-[#71808A]">
              مجموعة من المشاريع التي تعكس خبرتنا في تنفيذ الأعمال الإنشائية
              وفق أعلى معايير الجودة والاحترافية.
            </p>
          </div>

          <div v-if="!loading && !error && projects.length" class="status-tabs">
            <button
              v-for="s in statusTabs"
              :key="s.value"
              type="button"
              :aria-pressed="activeStatus === s.value"
              :class="activeStatus === s.value ? 'active' : ''"
              @click="activeStatus = s.value"
            >
              {{ s.label }}
            </button>
          </div>
        </div>

        <!-- Loading -->
        <div
          v-if="loading"
          class="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4"
          aria-label="جارٍ التحميل"
        >
          <div v-for="n in 8" :key="n" class="aspect-[4/3] animate-pulse bg-[#E1EAEF]"></div>
        </div>

        <!-- Error -->
        <div v-else-if="error" class="empty-state">
          <i class="pi pi-exclamation-circle"></i>
          <h2>تعذر تحميل المشاريع</h2>
          <p>حدث خطأ أثناء تحميل البيانات. يرجى المحاولة مرة أخرى.</p>
          <button type="button" @click="fetchProjects">
            <i class="pi pi-refresh"></i>
            إعادة المحاولة
          </button>
        </div>

        <!-- Empty -->
        <div v-else-if="projects.length === 0" class="empty-state">
          <i class="pi pi-building"></i>
          <h2>لا توجد مشاريع حالياً</h2>
          <p>نعمل باستمرار على تحديث سجل أعمالنا. يرجى زيارتنا مرة أخرى.</p>
        </div>

        <template v-else>
          <!-- FEATURED PROJECT: FULL WIDTH -->
          <NuxtLink
            v-if="showcase"
            :to="`/projects/${showcase.id}`"
            data-reveal
            @mouseenter="hover($event, true)"
            @mouseleave="hover($event, false)"
            class="featured-project group mb-20 grid w-full lg:grid-cols-[1.55fr_1fr]"
          >
            <div class="featured-image">
              <img
                :src="showcase.image || FALLBACK_IMAGE"
                :alt="showcase.title"
                class="h-full w-full object-cover"
                @error="onImgError"
              />

              <span class="featured-label">
                <i class="pi pi-star-fill"></i>
                مشروع مميز
              </span>
            </div>

            <div class="featured-content">
              <span class="featured-category">
                {{ showcase.category }}
              </span>

              <h2>{{ showcase.title }}</h2>

              <p v-if="showcase.description">
                {{ showcase.description }}
              </p>

              <dl class="featured-specs">
                <div v-for="spec in showcase.specs" :key="spec.label">
                  <dt>{{ spec.label }}</dt>
                  <dd>{{ spec.value }}</dd>
                </div>
              </dl>

              <span class="featured-link">
                عرض تفاصيل المشروع
                <i data-arrow class="pi pi-arrow-left"></i>
              </span>
            </div>
          </NuxtLink>

          <!-- CATEGORY FILTERS -->
          <div
            v-if="categories.length > 2"
            class="categories-wrapper"
          >
            <div class="categories-heading">
              <span>تصنيف المشاريع</span>
              <span>{{ filtered.length }} مشروع</span>
            </div>

            <div class="categories-list">
              <button
                v-for="cat in categories"
                :key="cat.name"
                type="button"
                :aria-pressed="activeCategory === cat.name"
                :class="activeCategory === cat.name ? 'active' : ''"
                @click="activeCategory = cat.name"
              >
                {{ cat.name === ALL ? "كل الأعمال" : cat.name }}
                <span>{{ cat.count }}</span>
              </button>
            </div>
          </div>

          <!-- FILTER EMPTY STATE -->
          <div
            v-if="gridItems.length === 0 && !showcase"
            class="empty-state"
          >
            <i class="pi pi-filter-slash"></i>
            <h2>لا توجد مشاريع تطابق هذا التصنيف</h2>
            <button type="button" @click="resetFilters">
              عرض كل الأعمال
            </button>
          </div>

          <!-- PROJECT CARDS: FULL WIDTH GRID -->
          <TransitionGroup
            v-else
            :css="false"
            @enter="onCardEnter"
            @leave="(_: Element, done: () => void) => done()"
            tag="div"
            class="projects-grid mt-10 grid w-full grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4"
          >
            <NuxtLink
              v-for="project in gridItems"
              :key="project.id"
              :to="`/projects/${project.id}`"
              data-reveal
              @mouseenter="hover($event, true)"
              @mouseleave="hover($event, false)"
              class="project-card group flex min-w-0 flex-col"
            >
              <div class="project-image">
                <img
                  :src="project.image || FALLBACK_IMAGE"
                  :alt="project.title"
                  loading="lazy"
                  class="h-full w-full object-cover"
                  @error="onImgError"
                />

                <span
                  class="project-status"
                  :class="project.completed ? 'completed' : 'in-progress'"
                >
                  {{ project.completed ? "مكتمل" : "قيد التنفيذ" }}
                </span>

                <span class="project-image-action">
                  <i class="pi pi-arrow-up-left"></i>
                </span>
              </div>

              <div class="project-card-content">
                <div class="flex items-center justify-between gap-3">
                  <span class="project-category">{{ project.category }}</span>
                  <span v-if="project.year" class="project-year">{{ project.year }}</span>
                </div>

                <h3>{{ project.title }}</h3>

                <p v-if="project.description">
                  {{ project.description }}
                </p>

                <div class="project-meta">
                  <span>
                    <i class="pi pi-map-marker"></i>
                    {{ project.location }}
                  </span>

                  <span v-if="project.area">
                    <i class="pi pi-expand"></i>
                    {{ project.area }}
                  </span>
                </div>

                <div class="project-card-footer">
                  <span>تفاصيل المشروع</span>
                  <i data-arrow class="pi pi-arrow-left"></i>
                </div>
              </div>
            </NuxtLink>
          </TransitionGroup>
        </template>
      </div>
    </section>

  </main>
</template>


<script setup lang="ts">
import { ref, computed, watch, nextTick, onMounted, onUnmounted } from "vue";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useApiMethods } from "~/composables/useApiMethods";
import { API_ENDPOINTS } from "~/config/endpoints";
import { demoProjectImage } from "~/utils/demoImages";

definePageMeta({ key: (r) => r.fullPath });

const { getMethod } = useApiMethods();
const { onImgError } = useImageFallback();
useGsapAnimations();

const ALL = "__all__";
const FALLBACK_IMAGE = demoProjectImage("");

interface Spec {
  label: string;
  value: string;
}
interface ProjectCard {
  id: string | number;
  title: string;
  category: string;
  location: string;
  year: string;
  area: string;
  description: string;
  image: string;
  completed: boolean;
  featured: boolean;
  order: number;
  specs: Spec[];
}

const projects = ref<ProjectCard[]>([]);
const loading = ref(true);
const error = ref(false);
const activeCategory = ref<string>(ALL);
const activeStatus = ref<"all" | "completed" | "in_progress">("all");

// w-screen layers include the scrollbar width; clip x-overflow on <body> here only.
useHead({
  title: "سجل المشاريع والأعمال | شركة معراج التشييد للمقاولات العامة",
  meta: [
    {
      name: "description",
      content:
        "استعرض مشاريع معراج التشييد للمقاولات العامة وأعمالنا الإنشائية والتشطيبات في مختلف مناطق المملكة العربية السعودية.",
    },
  ],
  bodyAttrs: { class: "overflow-x-clip" },
});

// Accept [..], { data: [..] } or { items: [..] } response shapes
const toList = (res: any): any[] => {
  const d = res?.data;
  if (Array.isArray(d)) return d;
  if (Array.isArray(d?.data)) return d.data;
  if (Array.isArray(d?.items)) return d.items;
  return [];
};

// Supports both naming styles (titleAr / title, shortDescriptionAr / description ...)
const normalize = (p: any): ProjectCard => {
  const client = p.client || "";
  const area = p.area || "";
  const duration = p.duration || "";
  const year = p.year ? String(p.year) : "";
  return {
    id: p.id,
    title: p.titleAr || p.title || "",
    category: p.category || "إنشاءات",
    location: p.location || "الرياض",
    year,
    area,
    description:
      p.shortDescriptionAr ||
      p.description ||
      p.descriptionAr ||
      p.fullDescription ||
      "",
    image:
      p.coverImage ||
      (Array.isArray(p.images) ? p.images[0] : "") ||
      demoProjectImage(String(p.slug || p.id), p.category),
    completed: p.status === "completed",
    featured: !!p.featured,
    order: Number(p.order ?? 0),
    specs: [
      client && { label: "العميل", value: client },
      area && { label: "المساحة", value: area },
      duration && { label: "المدة", value: duration },
      year && { label: "سنة الإنجاز", value: year },
    ].filter(Boolean) as Spec[],
  };
};

const fetchProjects = async () => {
  loading.value = true;
  error.value = false;

  try {
    const res = await getMethod(API_ENDPOINTS.PUBLIC.PROJECTS);
    // getMethod swallows errors and returns null
    if (res === null) throw new Error("projects request failed");
    projects.value = toList(res)
      .map(normalize)
      .sort((a, b) => a.order - b.order);
  } catch (err) {
    console.error("Failed to load projects:", err);
    projects.value = [];
    error.value = true;
  } finally {
    loading.value = false;
  }
};


/* ---------- derived data ---------- */

const statusTabs = [
  { value: "all", label: "الكل" },
  { value: "completed", label: "مكتملة" },
  { value: "in_progress", label: "قيد التنفيذ" },
] as const;

const matchesStatus = (p: ProjectCard) =>
  activeStatus.value === "all" ||
  (activeStatus.value === "completed" ? p.completed : !p.completed);

const categories = computed(() => {
  const map = new Map<string, number>();
  projects.value.filter(matchesStatus).forEach((p) =>
    map.set(p.category, (map.get(p.category) ?? 0) + 1),
  );
  const total = [...map.values()].reduce((a, b) => a + b, 0);
  return [
    { name: ALL, count: total },
    ...[...map.entries()].map(([name, count]) => ({ name, count })),
  ];
});

const filtered = computed(() =>
  projects.value.filter(
    (p) =>
      matchesStatus(p) &&
      (activeCategory.value === ALL || p.category === activeCategory.value),
  ),
);

// the featured showcase only appears with the default (unfiltered) view
const showcase = computed(() =>
  activeCategory.value === ALL && activeStatus.value === "all"
    ? (projects.value.find((p) => p.featured) ?? null)
    : null,
);

const gridItems = computed(() =>
  showcase.value
    ? filtered.value.filter((p) => p.id !== showcase.value!.id)
    : filtered.value,
);

const resetFilters = () => {
  activeCategory.value = ALL;
  activeStatus.value = "all";
};

// "18,500 م²" -> 18500
const areaNumber = (s: string) => {
  const n = Number(String(s).replace(/[^\d.]/g, ""));
  return Number.isFinite(n) ? n : 0;
};

const stats = computed(() => {
  const list = projects.value;
  const totalArea = list.reduce((sum, p) => sum + areaNumber(p.area), 0);
  const count = (n: number) => Math.round(n * progress.value);
  return [
    { value: count(list.length), label: "مشروع في سجلنا" },
    { value: count(list.filter((p) => p.completed).length), label: "مشروع مكتمل" },
    { value: count(list.filter((p) => !p.completed).length), label: "قيد التنفيذ حالياً" },
    {
      value: totalArea ? `${count(totalArea).toLocaleString("en-US")} م²` : "—",
      label: "إجمالي مساحات المشاريع",
    },
  ];
});

/* ---------- GSAP animations ---------- */

const root = ref<HTMLElement | null>(null);
const progress = ref(1); // drives the stat count-up
let ctx: gsap.Context | undefined;
let reveals: ScrollTrigger[] = [];

const reducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const animateHero = () => {
  const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
  tl.from("[data-hero]", { y: 32, autoAlpha: 0, duration: 0.8, stagger: 0.12 });
  tl.fromTo(
    "[data-draw] path",
    {
      strokeDasharray: (_: number, el: SVGPathElement) => el.getTotalLength(),
      strokeDashoffset: (_: number, el: SVGPathElement) => el.getTotalLength(),
    },
    { strokeDashoffset: 0, duration: 1.4, stagger: 0.12, ease: "power2.inOut" },
    0.2,
  );
  tl.from("[data-stat]", { y: 20, autoAlpha: 0, duration: 0.5, stagger: 0.08 }, 0.4);
};

const animateContent = () => {
  const counter = { p: 0 };
  progress.value = 0;
  gsap.to(counter, {
    p: 1,
    duration: 1.4,
    ease: "power2.out",
    onUpdate: () => {
      progress.value = counter.p;
    },
  });

  gsap.set("[data-reveal]", { y: 40, autoAlpha: 0 });
  reveals = ScrollTrigger.batch("[data-reveal]", {
    start: "top 90%",
    once: true,
    onEnter: (els) =>
      gsap.to(els, { y: 0, autoAlpha: 1, duration: 0.7, stagger: 0.1, ease: "power3.out" }),
  });
};

watch(loading, async (isLoading) => {
  if (isLoading || error.value || reducedMotion()) return;
  await nextTick();
  ctx?.add(animateContent);
});

// filtering moves cards around, so stop scroll reveals and show everything
watch([activeStatus, activeCategory], () => {
  reveals.forEach((t) => t.kill());
  reveals = [];
  const els = root.value?.querySelectorAll("[data-reveal]");
  if (els?.length) {
    gsap.killTweensOf(els);
    gsap.set(els, { clearProps: "opacity,visibility,transform" });
  }
});

const onCardEnter = (el: Element, done: () => void) => {
  if (reducedMotion()) return done();
  gsap.fromTo(
    el,
    { y: 24, autoAlpha: 0 },
    { y: 0, autoAlpha: 1, duration: 0.45, ease: "power2.out", onComplete: done },
  );
};

const hover = (e: Event, active: boolean) => {
  if (reducedMotion()) return;
  const card = e.currentTarget as HTMLElement;
  const img = card.querySelector("img");
  const arrow = card.querySelector("[data-arrow]");
  if (img) gsap.to(img, { scale: active ? 1.05 : 1, duration: 0.7, ease: "power2.out", overwrite: true });
  if (arrow) gsap.to(arrow, { x: active ? -6 : 0, duration: 0.3, overwrite: true });
};

onMounted(() => {
  gsap.registerPlugin(ScrollTrigger);
  ctx = gsap.context(() => {
    if (!reducedMotion()) animateHero();
  }, root.value!);
  fetchProjects();
});

onUnmounted(() => ctx?.revert());
</script>

<style scoped>

/* =====================================
   FULL WIDTH PAGE STRUCTURE
===================================== */

.projects-page {
  width: 100%;
  max-width: 100%;
  overflow-x: clip;
  background: #f3f7f9;
}

.hero-section,
.portfolio-section {
  width: 100%;
  max-width: 100%;
}

.hero-container,
.portfolio-container {
  width: 100%;
  max-width: none;
  margin-inline: auto;
}

/* =====================================
   HERO
===================================== */

.hero-section {
  min-height: 650px;
  background: #14202a;
  color: white;
}

.blueprint {
  background-color: #14202a;
  background-image:
    linear-gradient(rgba(42, 169, 227, .12) 1px, transparent 1px),
    linear-gradient(90deg, rgba(42, 169, 227, .12) 1px, transparent 1px),
    linear-gradient(rgba(42, 169, 227, .045) 1px, transparent 1px),
    linear-gradient(90deg, rgba(42, 169, 227, .045) 1px, transparent 1px);
  background-size: 120px 120px, 120px 120px, 24px 24px, 24px 24px;
}

.hero-overlay {
  background:
    radial-gradient(ellipse at 75% 45%, rgba(42,169,227,.13), transparent 45%),
    linear-gradient(90deg, rgba(20,32,42,.1), rgba(20,32,42,.55));
}

.hero-bottom-line {
  height: 3px;
  width: 100%;
  background: linear-gradient(
    90deg,
    transparent,
    #0f6f9e,
    #2aa9e3,
    #75d0f5,
    transparent
  );
}

.hero-eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  padding: 11px 17px;
  border: 1px solid rgba(199,216,225,.2);
  background: rgba(255,255,255,.055);
  color: #c7d8e1;
  font-size: 12px;
  font-weight: 700;
}

.hero-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #2aa9e3;
  box-shadow: 0 0 12px #2aa9e3;
}

.hero-primary-btn,
.hero-secondary-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  min-height: 52px;
  padding: 13px 24px;
  font-size: 13px;
  font-weight: 700;
  transition: .25s ease;
}

.hero-primary-btn {
  background: #2aa9e3;
  color: #14202a;
}

.hero-primary-btn:hover {
  background: #75d0f5;
  transform: translateY(-3px);
}

.hero-secondary-btn {
  border: 1px solid rgba(199,216,225,.35);
  color: white;
}

.hero-secondary-btn:hover {
  border-color: #2aa9e3;
  background: rgba(42,169,227,.1);
}

.hero-feature {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  color: #c7d8e1;
  font-size: 12px;
}

.hero-feature i {
  color: #2aa9e3;
  font-size: 16px;
}

.hero-visual {
  align-items: center;
  justify-content: center;
  min-width: 0;
  padding: 25px;
  opacity: .85;
}

.hero-visual svg {
  max-height: 380px;
  overflow: visible;
}

/* =====================================
   STATISTICS
===================================== */

.stats-bar {
  position: relative;
  z-index: 2;
  margin-bottom: -1px;
}

.stat-card {
  position: relative;
  display: flex;
  min-width: 0;
  min-height: 155px;
  flex-direction: column;
  justify-content: center;
  overflow: hidden;
  padding: 24px;
  background: #1c303c;
  transition: background .25s ease;
}

.stat-card:hover {
  background: #223c4b;
}

.stat-index {
  margin-bottom: 8px;
  color: #2aa9e3;
  font-size: 10px;
  font-weight: 700;
}

.stat-card dd {
  overflow-wrap: anywhere;
}

.stat-card dt {
  margin-top: 10px;
  color: #b7cad6;
  font-size: 12px;
}

.stat-accent {
  position: absolute;
  bottom: 0;
  right: 0;
  width: 0;
  height: 3px;
  background: #2aa9e3;
  transition: width .3s ease;
}

.stat-card:hover .stat-accent {
  width: 100%;
}

/* =====================================
   PORTFOLIO
===================================== */

.portfolio-section {
  background: #f3f7f9;
}

.section-kicker {
  display: flex;
  align-items: center;
  gap: 10px;
  color: #0f6f9e;
  font-size: 12px;
  font-weight: 700;
}

.section-kicker span {
  width: 30px;
  height: 2px;
  background: #2aa9e3;
}

.portfolio-heading h2 {
  color: #14202a;
}

.portfolio-heading p {
  color: #71808a;
}

/* =====================================
   STATUS FILTER
===================================== */

.status-tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
  padding: 4px;
  border: 1px solid #dce6eb;
  background: white;
}

.status-tabs button {
  padding: 12px 20px;
  color: #44505a;
  font-size: 12px;
  font-weight: 700;
  transition: .2s ease;
}

.status-tabs button:hover {
  background: #eaf6fc;
}

.status-tabs button.active {
  background: #14202a;
  color: white;
}

/* =====================================
   FEATURED PROJECT
===================================== */

.featured-project {
  min-width: 0;
  overflow: hidden;
  border: 1px solid #dce6eb;
  background: white;
  box-shadow: 0 15px 45px rgba(20,32,42,.06);
  transition: box-shadow .3s ease;
}

.featured-project:hover {
  box-shadow: 0 25px 65px rgba(20,32,42,.12);
}

.featured-image {
  position: relative;
  min-width: 0;
  min-height: 350px;
  overflow: hidden;
  background: #e1eaef;
}

.featured-image img {
  transition: transform .8s ease;
}

.featured-project:hover .featured-image img {
  transform: scale(1.04);
}

.featured-label {
  position: absolute;
  top: 20px;
  right: 20px;
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 11px 15px;
  background: #14202a;
  color: white;
  font-size: 11px;
  font-weight: 700;
}

.featured-label i {
  color: #2aa9e3;
}

.featured-content {
  display: flex;
  min-width: 0;
  flex-direction: column;
  padding: clamp(25px, 4vw, 55px);
}

.featured-category {
  color: #0f6f9e;
  font-size: 12px;
  font-weight: 700;
}

.featured-content h2 {
  margin-top: 15px;
  color: #14202a;
  font-family: "Cairo", sans-serif;
  font-size: clamp(25px, 3vw, 36px);
  font-weight: 800;
  line-height: 1.6;
  overflow-wrap: anywhere;
}

.featured-content > p {
  margin-top: 15px;
  color: #71808a;
  font-size: 13px;
  line-height: 2.1;
}

.featured-specs {
  margin-top: 25px;
  border-top: 1px solid #dce6eb;
}

.featured-specs > div {
  display: flex;
  justify-content: space-between;
  gap: 15px;
  padding: 14px 0;
  border-bottom: 1px solid #e9eff2;
  font-size: 12px;
}

.featured-specs dt {
  color: #71808a;
}

.featured-specs dd {
  text-align: left;
  font-weight: 700;
  overflow-wrap: anywhere;
}

.featured-link {
  display: inline-flex;
  align-items: center;
  gap: 13px;
  margin-top: auto;
  padding-top: 30px;
  color: #0f6f9e;
  font-size: 12px;
  font-weight: 700;
}

.featured-link i {
  transition: transform .3s ease;
}

.featured-project:hover .featured-link i {
  transform: translateX(-6px);
}

/* =====================================
   CATEGORIES
===================================== */

.categories-wrapper {
  margin-top: 35px;
  border-block: 1px solid #dce6eb;
}

.categories-heading {
  display: flex;
  justify-content: space-between;
  gap: 15px;
  padding: 15px 0;
  color: #71808a;
  font-size: 11px;
  font-weight: 700;
}

.categories-list {
  display: flex;
  gap: 28px;
  overflow-x: auto;
  scrollbar-width: thin;
  scrollbar-color: #2aa9e3 #e1eaef;
}

.categories-list button {
  display: flex;
  flex: 0 0 auto;
  align-items: center;
  gap: 9px;
  padding: 15px 0;
  border-bottom: 3px solid transparent;
  color: #44505a;
  font-size: 12px;
  font-weight: 600;
  transition: .2s ease;
}

.categories-list button.active {
  border-color: #2aa9e3;
  color: #14202a;
  font-weight: 800;
}

.categories-list button span {
  color: #0f6f9e;
  font-size: 11px;
}

/* =====================================
   PROJECT GRID
===================================== */

.projects-grid {
  align-items: stretch;
}

.project-card {
  min-width: 0;
  background: white;
  border: 1px solid #e1e9ed;
  transition:
    transform .3s ease,
    border-color .3s ease,
    box-shadow .3s ease;
}

.project-card:hover {
  transform: translateY(-5px);
  border-color: #2aa9e3;
  box-shadow: 0 18px 45px rgba(20,32,42,.09);
}

.project-image {
  position: relative;
  aspect-ratio: 4 / 3;
  overflow: hidden;
  background: #e1eaef;
}

.project-image img {
  transition: transform .7s ease;
}

.project-card:hover .project-image img {
  transform: scale(1.06);
}

.project-status {
  position: absolute;
  top: 15px;
  right: 15px;
  padding: 9px 13px;
  font-size: 10px;
  font-weight: 800;
}

.project-status.completed {
  background: white;
  color: #14202a;
}

.project-status.in-progress {
  background: #2aa9e3;
  color: #14202a;
}

.project-image-action {
  position: absolute;
  bottom: 15px;
  left: 15px;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 38px;
  height: 38px;
  background: #14202a;
  color: white;
  opacity: 0;
  transform: translateY(8px);
  transition: .3s ease;
}

.project-card:hover .project-image-action {
  opacity: 1;
  transform: translateY(0);
}

.project-card-content {
  display: flex;
  flex: 1;
  flex-direction: column;
  min-width: 0;
  padding: 20px;
}

.project-category {
  color: #0f6f9e;
  font-size: 11px;
  font-weight: 800;
}

.project-year {
  color: #87949d;
  font-size: 10px;
}

.project-card-content h3 {
  margin-top: 12px;
  color: #14202a;
  font-family: "Cairo", sans-serif;
  font-size: 19px;
  font-weight: 800;
  line-height: 1.7;
  transition: color .2s ease;
}

.project-card:hover h3 {
  color: #0f6f9e;
}

.project-card-content > p {
  display: -webkit-box;
  overflow: hidden;
  margin-top: 10px;
  color: #71808a;
  font-size: 12px;
  line-height: 2;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
}

.project-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 12px 18px;
  margin-top: auto;
  padding-top: 22px;
  color: #71808a;
  font-size: 10px;
}

.project-meta span {
  display: inline-flex;
  align-items: center;
  gap: 7px;
}

.project-meta i {
  color: #2aa9e3;
}

.project-card-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: 18px;
  padding-top: 15px;
  border-top: 1px solid #e1eaef;
  color: #0f6f9e;
  font-size: 11px;
  font-weight: 800;
}

.project-card-footer i {
  transition: transform .25s ease;
}

.project-card:hover .project-card-footer i {
  transform: translateX(-5px);
}

/* =====================================
   EMPTY STATES
===================================== */

.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 320px;
  padding: 35px 20px;
  border: 1px dashed #c7d8e1;
  background: white;
  text-align: center;
}

.empty-state > i {
  margin-bottom: 20px;
  color: #2aa9e3;
  font-size: 35px;
}

.empty-state h2 {
  font-family: "Cairo", sans-serif;
  font-size: 21px;
  font-weight: 800;
}

.empty-state p {
  margin-top: 10px;
  color: #71808a;
  font-size: 12px;
  line-height: 2;
}

.empty-state button {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  margin-top: 23px;
  padding: 13px 22px;
  background: #14202a;
  color: white;
  font-size: 12px;
  font-weight: 700;
}

.empty-state button:hover {
  background: #0f6f9e;
}

/* =====================================
   RESPONSIVE
===================================== */

@media (max-width: 1024px) {
  .hero-section {
    min-height: auto;
  }

  .featured-image {
    min-height: 350px;
  }
}

@media (max-width: 640px) {
  .hero-content {
    padding-block: 65px;
  }

  .hero-copy h1 {
    font-size: 36px;
  }

  .hero-feature {
    font-size: 11px;
  }

  .stat-card {
    min-height: 130px;
    padding: 17px;
  }

  .stat-card dd {
    font-size: 30px;
  }

  .featured-image {
    min-height: 260px;
  }

  .featured-content {
    padding: 24px;
  }

  .categories-list {
    gap: 22px;
  }

  .project-card-content {
    padding: 16px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .projects-page *,
  .projects-page *::before,
  .projects-page *::after {
    transition-duration: .01ms !important;
    animation-duration: .01ms !important;
  }
}

</style>