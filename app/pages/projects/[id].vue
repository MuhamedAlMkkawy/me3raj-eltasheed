<template>
  <main ref="root" dir="rtl" class="relative w-full font-['IBM_Plex_Sans_Arabic'] text-[#1F2A30]">
    <div class="pointer-events-none absolute inset-y-0 left-1/2 -z-20 w-screen -translate-x-1/2 bg-[#F5F9FB]"></div>

    <!-- Loading -->
    <div v-if="loading" class="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8" aria-label="جارٍ التحميل">
      <div class="h-10 w-2/3 animate-pulse bg-[#E1EAEF]"></div>
      <div class="mt-8 aspect-[4/3] animate-pulse bg-[#E1EAEF] md:aspect-[21/9]"></div>
      <div class="mt-8 h-32 animate-pulse bg-[#E1EAEF]"></div>
    </div>

    <!-- Error / not found -->
    <div v-else-if="!project" class="mx-auto max-w-xl px-4 py-28 text-center">
      <h1 class="font-['Reem_Kufi'] text-2xl font-bold">تعذر العثور على المشروع</h1>
      <p class="mt-2 text-sm leading-7 text-[#44505A]">قد يكون المشروع غير متاح أو حدث خطأ أثناء تحميل البيانات.</p>
      <div class="mt-7 flex flex-wrap justify-center gap-3">
        <button type="button" class="bg-[#1F2A30] px-6 py-3 text-sm font-bold text-white hover:bg-[#0F6F9E]" @click="fetchProject">
          إعادة المحاولة
        </button>
        <NuxtLink to="/projects" class="border border-[#1F2A30] bg-white px-6 py-3 text-sm font-bold hover:bg-[#EAF6FC]">
          كل المشاريع
        </NuxtLink>
      </div>
    </div>

    <template v-else>
      <!-- HERO: drawing sheet -->
      <section class="relative isolate">
        <div class="sheet-grid pointer-events-none absolute inset-y-0 left-1/2 -z-10 w-screen -translate-x-1/2"></div>

        <div class="mx-auto max-w-7xl px-4 pt-8 sm:px-6 lg:px-8">
          <nav class="flex flex-wrap items-center gap-2 text-xs text-[#44505A]" aria-label="breadcrumb">
            <NuxtLink to="/" class="hover:text-[#0F6F9E]">الرئيسية</NuxtLink>
            <i class="pi pi-angle-left text-[9px]"></i>
            <NuxtLink to="/projects" class="hover:text-[#0F6F9E]">المشاريع</NuxtLink>
            <i class="pi pi-angle-left text-[9px]"></i>
            <span class="line-clamp-1 font-bold text-[#0F6F9E]">{{ project.titleAr }}</span>
          </nav>

          <div class="max-w-4xl py-10 lg:py-14">
            <div data-hero class="flex flex-wrap items-center gap-3 text-xs font-bold">
              <span class="px-3 py-2" :class="isCompleted ? 'bg-[#1F2A30] text-white' : 'bg-[#2AA9E3]'">
                {{ isCompleted ? "مشروع مكتمل" : "قيد التنفيذ" }}
              </span>
              <span class="text-[#0F6F9E]">{{ project.category || "مقاولات عامة" }}</span>
            </div>
            <h1 data-hero class="mt-5 font-['Reem_Kufi'] text-3xl font-bold leading-[1.5] sm:text-4xl md:text-6xl">
              {{ project.titleAr }}
            </h1>
          </div>

          <div data-cover class="aspect-[4/3] overflow-hidden bg-[#E1EAEF] md:aspect-[21/9]">
            <img :src="cover" :alt="project.titleAr" class="h-full w-full object-cover" @error="onImgError" />
          </div>

          <!-- Title block -->
          <dl class="grid grid-cols-2 gap-px border-2 border-[#1F2A30] bg-[#1F2A30] lg:grid-cols-4">
            <div v-for="fact in facts" :key="fact.label" data-fact class="min-w-0 bg-white p-4 sm:p-6">
              <dt class="flex items-center gap-2 text-xs text-[#44505A]">
                <i :class="['pi', fact.icon, 'text-[#0F6F9E]']"></i>
                {{ fact.label }}
              </dt>
              <dd class="mt-2 break-words font-['Reem_Kufi'] text-lg font-bold sm:text-xl">
                <bdi>{{ fact.value }}</bdi>
              </dd>
            </div>
          </dl>
        </div>
      </section>

      <!-- BODY -->
      <section class="py-14 sm:py-20">
        <div class="mx-auto grid max-w-7xl items-start gap-12 px-4 sm:px-6 lg:grid-cols-[1fr_320px] lg:px-8">
          <div class="min-w-0 space-y-16">
            <div data-reveal>
              <h2 class="border-b-2 border-[#1F2A30] pb-4 font-['Reem_Kufi'] text-2xl font-bold sm:text-3xl">
                تفاصيل ونطاق العمل
              </h2>
              <p class="mt-6 max-w-[70ch] whitespace-pre-line text-base leading-9">
                {{
                  project.fullDescriptionAr ||
                  project.descriptionAr ||
                  project.shortDescriptionAr ||
                  (project as any).fullDescription ||
                  (project as any).description ||
                  "تم تنفيذ المشروع وفق أعلى المعايير الهندسية وكود البناء السعودي، مع الإشراف الميداني الكامل وضمان الجودة في جميع مراحل التنفيذ."
                }}
              </p>
            </div>

            <div v-if="gallery.length">
              <div class="flex items-end justify-between gap-4 border-b-2 border-[#1F2A30] pb-4">
                <h2 class="font-['Reem_Kufi'] text-2xl font-bold sm:text-3xl">معرض صور المشروع</h2>
                <span class="shrink-0 text-xs text-[#44505A]">عدد الصور: {{ gallery.length }}</span>
              </div>

              <div class="mt-6 grid grid-cols-2 gap-3 md:grid-cols-3">
                <button
                  v-for="(img, idx) in gallery"
                  :key="idx"
                  type="button"
                  data-reveal
                  class="relative overflow-hidden bg-[#E1EAEF]"
                  :class="idx === 0 ? 'col-span-2 aspect-[16/9] md:col-span-3' : 'aspect-[4/3]'"
                  :aria-label="`عرض الصورة ${idx + 1}`"
                  @click="openLightbox(idx)"
                  @mouseenter="hover($event, true)"
                  @mouseleave="hover($event, false)"
                >
                  <img
                    :src="img"
                    :alt="`${project.titleAr} - ${idx + 1}`"
                    loading="lazy"
                    class="h-full w-full object-cover"
                    @error="onImgError"
                  />
                  <span class="absolute bottom-0 left-0 flex h-10 w-10 items-center justify-center bg-white">
                    <i class="pi pi-search-plus"></i>
                  </span>
                </button>
              </div>
            </div>
          </div>

          <aside class="space-y-4 lg:sticky lg:top-24">
            <div data-reveal class="bg-[#1F2A30] p-7 text-white">
              <h2 class="font-['Reem_Kufi'] text-xl font-bold leading-relaxed">هل لديك مشروع مماثل ترغب بتنفيذه؟</h2>
              <p class="mt-3 text-sm leading-7 text-[#C7D8E1]">
                نحن نوفر الخبرة والمعدات لضمان إنجاز مشروعك بأعلى كفاءة وجودة.
              </p>
              <NuxtLink
                to="/contact"
                class="mt-6 flex items-center justify-center bg-[#2AA9E3] px-6 py-4 text-sm font-bold text-[#1F2A30] hover:bg-white"
              >
                طلب تسعير واستشارة
              </NuxtLink>
            </div>

            <NuxtLink
              to="/projects"
              class="flex items-center justify-between border border-[#1F2A30] bg-white px-5 py-4 text-sm font-bold hover:bg-[#EAF6FC]"
            >
              <span>العودة لكل المشاريع</span>
              <i class="pi pi-arrow-left text-xs"></i>
            </NuxtLink>
          </aside>
        </div>
      </section>
    </template>

    <!-- Lightbox -->
    <Teleport to="body">
      <Transition :css="false" @enter="fadeIn" @leave="fadeOut">
        <div
          v-if="lightboxIndex !== null"
          dir="rtl"
          class="fixed inset-0 z-[9999] flex flex-col bg-[#1F2A30] font-['IBM_Plex_Sans_Arabic'] text-white"
          role="dialog"
          aria-modal="true"
          aria-label="معرض الصور"
        >
          <div class="flex items-center justify-between p-4">
            <button type="button" class="h-11 w-11 bg-white/10 hover:bg-[#2AA9E3]" aria-label="إغلاق" @click="closeLightbox">
              <i class="pi pi-times"></i>
            </button>
            <bdi dir="ltr" class="text-sm font-bold">{{ lightboxIndex + 1 }} / {{ gallery.length }}</bdi>
          </div>

          <div class="flex min-h-0 flex-1 items-center justify-center px-4" @click.self="closeLightbox">
            <img
              :key="lightboxIndex"
              :src="gallery[lightboxIndex]"
              :alt="`${project?.titleAr} - ${lightboxIndex + 1}`"
              class="max-h-full max-w-full object-contain"
              @load="showImage"
              @error="onImgError"
            />
          </div>

          <div class="flex justify-center gap-3 p-4">
            <template v-if="gallery.length > 1">
              <button type="button" class="h-12 w-16 bg-white/10 hover:bg-[#2AA9E3]" aria-label="السابق" @click="step(-1)">
                <i class="pi pi-angle-right text-xl"></i>
              </button>
              <button type="button" class="h-12 w-16 bg-white/10 hover:bg-[#2AA9E3]" aria-label="التالي" @click="step(1)">
                <i class="pi pi-angle-left text-xl"></i>
              </button>
            </template>
          </div>
        </div>
      </Transition>
    </Teleport>
  </main>
</template>

<script setup lang="ts">
import { ref, computed, watch, nextTick, onMounted, onBeforeUnmount } from "vue";
import { useRoute } from "vue-router";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useApiMethods } from "~/composables/useApiMethods";
import { API_ENDPOINTS } from "~/config/endpoints";
import type { ProjectItem } from "~/types";

const FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1600&q=80";

// Remount the page whenever the route changes (e.g. /projects/1 -> /projects/2)
definePageMeta({ key: (r) => r.fullPath });

const route = useRoute();
const id = computed(() => String(route.params.id));
const { getMethod } = useApiMethods();
const { onImgError } = useImageFallback();
useGsapAnimations();

const lightboxIndex = ref<number | null>(null);

// Accept { data: {..} }, { data: { data: {..} } } or { data: [{..}] }
const toProject = (res: any): ProjectItem | null => {
  let d = res?.data;
  if (d && !Array.isArray(d) && d.data && typeof d.data === "object") d = d.data;
  if (Array.isArray(d)) d = d[0];
  return d && typeof d === "object" ? (d as ProjectItem) : null;
};

// Gallery can be string[], object[] ({url|src|image}), a JSON string or a CSV string
const toGallery = (raw: any): string[] => {
  let v = raw;
  if (typeof v === "string") {
    const s = v.trim();
    if (!s) return [];
    try {
      v = JSON.parse(s);
    } catch {
      v = s.split(/[\n,]+/);
    }
  }
  if (!Array.isArray(v)) return [];
  return v
    .map((it: any) =>
      typeof it === "string" ? it.trim() : it?.url || it?.src || it?.image || "",
    )
    .filter(Boolean);
};

const project = ref<ProjectItem | null>(null);
const loading = ref(true);
let requestId = 0; // ignore responses from outdated requests

const fetchProject = async () => {
  const current = ++requestId;
  loading.value = true;

  try {
    const res = await getMethod(API_ENDPOINTS.PUBLIC.PROJECT_BY_ID(id.value));
    if (current !== requestId) return;
    // getMethod swallows errors and returns null
    if (res === null) throw new Error("project request failed");
    project.value = toProject(res);
  } catch (err) {
    if (current !== requestId) return;
    console.error("Failed to load project:", err);
    project.value = null;
  } finally {
    if (current === requestId) loading.value = false;
  }
};

// w-screen layers include the scrollbar width; clip x-overflow on <body> here only.
useHead({
  title: computed(() =>
    project.value
      ? `${project.value.titleAr} | مشاريع معراج التشييد للمقاولات العامة`
      : "مشاريعنا | معراج التشييد للمقاولات العامة",
  ),
  bodyAttrs: { class: "overflow-x-clip" },
});

const cover = computed(() => project.value?.coverImage || FALLBACK_IMAGE);
const gallery = computed<string[]>(() => toGallery(project.value?.gallery || (project.value as any)?.images));
const isCompleted = computed(() => project.value?.status === "completed");

const facts = computed(() => [
  { icon: "pi-user", label: "العميل", value: project.value?.client || "خاص" },
  {
    icon: "pi-map-marker",
    label: "الموقع",
    value: project.value?.location || "المملكة العربية السعودية",
  },
  {
    icon: "pi-calendar",
    label: "تاريخ الإنجاز",
    value: project.value?.year || "2024",
  },
  {
    icon: "pi-objects-column",
    label: "المساحة / النطاق",
    value: project.value?.area || "شامل التنفيذ",
  },
]);

/* Lightbox */
const openLightbox = (i: number) => (lightboxIndex.value = i);
const closeLightbox = () => (lightboxIndex.value = null);
const step = (dir: 1 | -1) => {
  if (lightboxIndex.value === null || !gallery.value.length) return;
  const n = gallery.value.length;
  lightboxIndex.value = (lightboxIndex.value + dir + n) % n;
};

const onKey = (e: KeyboardEvent) => {
  if (lightboxIndex.value === null) return;
  if (e.key === "Escape") closeLightbox();
  // RTL: left arrow = next, right arrow = previous
  if (e.key === "ArrowLeft") step(1);
  if (e.key === "ArrowRight") step(-1);
};

/* ---------- GSAP animations ---------- */

const root = ref<HTMLElement | null>(null);
let ctx: gsap.Context | undefined;

const reducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const animatePage = () => {
  gsap.from("[data-hero]", { y: 32, autoAlpha: 0, duration: 0.8, stagger: 0.12, ease: "power3.out" });
  gsap.fromTo(
    "[data-cover]",
    { clipPath: "inset(0% 0% 0% 100%)" },
    { clipPath: "inset(0% 0% 0% 0%)", duration: 1.1, ease: "power3.inOut" },
  );
  gsap.from("[data-cover] img", { scale: 1.2, duration: 1.6, ease: "power2.out" });
  gsap.from("[data-fact]", { y: 20, autoAlpha: 0, duration: 0.5, stagger: 0.08, delay: 0.5 });

  gsap.set("[data-reveal]", { y: 40, autoAlpha: 0 });
  ScrollTrigger.batch("[data-reveal]", {
    start: "top 90%",
    once: true,
    onEnter: (els) =>
      gsap.to(els, { y: 0, autoAlpha: 1, duration: 0.7, stagger: 0.1, ease: "power3.out" }),
  });
};

watch(loading, async (isLoading) => {
  ctx?.revert();
  if (isLoading) return;
  await nextTick();
  if (!project.value || !root.value || reducedMotion()) return;
  ctx = gsap.context(animatePage, root.value);
});

const hover = (e: Event, active: boolean) => {
  if (reducedMotion()) return;
  const img = (e.currentTarget as HTMLElement).querySelector("img");
  if (img) gsap.to(img, { scale: active ? 1.05 : 1, duration: 0.6, ease: "power2.out", overwrite: true });
};

const fadeIn = (el: Element, done: () => void) => {
  gsap.fromTo(el, { autoAlpha: 0 }, { autoAlpha: 1, duration: reducedMotion() ? 0 : 0.25, onComplete: done });
};
const fadeOut = (el: Element, done: () => void) => {
  gsap.to(el, { autoAlpha: 0, duration: reducedMotion() ? 0 : 0.2, onComplete: done });
};
const showImage = (e: Event) => {
  if (reducedMotion()) return;
  gsap.fromTo(e.target as HTMLElement, { autoAlpha: 0, scale: 0.97 }, { autoAlpha: 1, scale: 1, duration: 0.35 });
};

watch(lightboxIndex, (v) => {
  if (import.meta.client) {
    document.documentElement.style.overflow = v === null ? "" : "hidden";
  }
});

watch(id, () => fetchProject());

onMounted(() => {
  gsap.registerPlugin(ScrollTrigger);
  fetchProject();
  window.addEventListener("keydown", onKey);
});

onBeforeUnmount(() => {
  ctx?.revert();
  window.removeEventListener("keydown", onKey);
  if (import.meta.client) document.documentElement.style.overflow = "";
});
</script>

<style scoped>
.sheet-grid {
  background-color: #fff;
  background-image:
    linear-gradient(rgba(15, 111, 158, 0.07) 1px, transparent 1px),
    linear-gradient(90deg, rgba(15, 111, 158, 0.07) 1px, transparent 1px);
  background-size: 32px 32px;
}

a:focus-visible,
button:focus-visible {
  outline: 2px solid #2aa9e3;
  outline-offset: 2px;
}
</style>