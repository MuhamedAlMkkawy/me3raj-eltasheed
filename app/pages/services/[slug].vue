<template>
  <main ref="root" dir="rtl" class="relative w-full font-['IBM_Plex_Sans_Arabic'] text-[#14202A]">
    <div class="pointer-events-none absolute inset-y-0 left-1/2 -z-20 w-screen -translate-x-1/2 bg-[#F3F7F9]"></div>

    <!-- Loading -->
    <div v-if="loading" class="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8" aria-label="جارٍ التحميل">
      <div class="h-[340px] animate-pulse bg-[#E1EAEF]"></div>
      <div class="mt-8 h-48 animate-pulse bg-[#E1EAEF]"></div>
    </div>

    <!-- Error / not found -->
    <div v-else-if="!service" class="mx-auto max-w-xl px-4 py-28 text-center">
      <h1 class="font-['Reem_Kufi'] text-2xl font-bold">تعذر العثور على الخدمة</h1>
      <p class="mt-2 text-sm leading-7 text-[#44505A]">قد تكون الخدمة غير متاحة أو حدث خطأ أثناء تحميل البيانات.</p>
      <div class="mt-7 flex flex-wrap justify-center gap-3">
        <button type="button" class="bg-[#14202A] px-6 py-3 text-sm font-bold text-white hover:bg-[#0F6F9E]" @click="fetchService">
          إعادة المحاولة
        </button>
        <NuxtLink to="/services" class="border border-[#14202A] bg-white px-6 py-3 text-sm font-bold hover:bg-[#EAF6FC]">
          كل الخدمات
        </NuxtLink>
      </div>
    </div>

    <template v-else>
      <!-- HERO -->
      <section class="relative isolate">
        <div class="blueprint pointer-events-none absolute inset-y-0 left-1/2 -z-10 w-screen -translate-x-1/2 bg-[#14202A]">
          <div class="absolute inset-x-0 bottom-0 h-[3px] bg-gradient-to-l from-[#0F6F9E] via-[#2AA9E3] to-[#75D0F5]"></div>
        </div>

        <div class="mx-auto max-w-7xl px-4 pb-14 pt-8 sm:px-6 lg:px-8">
          <nav class="flex flex-wrap items-center gap-2 text-xs text-[#9FB6C4]" aria-label="breadcrumb">
            <NuxtLink to="/" class="hover:text-[#2AA9E3]">الرئيسية</NuxtLink>
            <i class="pi pi-angle-left text-[9px]"></i>
            <NuxtLink to="/services" class="hover:text-[#2AA9E3]">الخدمات</NuxtLink>
            <i class="pi pi-angle-left text-[9px]"></i>
            <span class="line-clamp-1 font-bold text-[#2AA9E3]">{{ service.title }}</span>
          </nav>

          <div class="grid items-center gap-10 pt-10 lg:grid-cols-2 lg:pt-14">
            <div>
              <span data-hero class="flex h-16 w-16 items-center justify-center bg-[#2AA9E3]">
                <i :class="[service.icon, 'text-3xl']"></i>
              </span>
              <h1 data-hero class="mt-6 font-['Reem_Kufi'] text-3xl font-bold leading-[1.5] text-white sm:text-4xl md:text-5xl">
                {{ service.title }}
              </h1>
              <p v-if="service.description" data-hero class="mt-5 max-w-xl text-base leading-8 text-[#B7CAD6]">
                {{ service.description }}
              </p>
            </div>

            <div data-cover class="aspect-[4/3] overflow-hidden border border-[#2AA9E3]/40">
              <img :src="service.image || FALLBACK_IMAGE" :alt="service.title" class="h-full w-full object-cover" @error="onImgError" />
            </div>
          </div>

          <dl class="mt-10 grid gap-px border-2 border-[#2AA9E3] bg-[#C7D8E1] sm:grid-cols-3">
            <div v-for="fact in facts" :key="fact.label" data-fact class="bg-white p-5 text-[#14202A]">
              <dt class="flex items-center gap-2 text-xs text-[#44505A]">
                <i :class="['pi', fact.icon, 'text-[#0F6F9E]']"></i>
                {{ fact.label }}
              </dt>
              <dd class="mt-2 font-['Reem_Kufi'] text-xl font-bold">{{ fact.value }}</dd>
            </div>
          </dl>
        </div>
      </section>

      <!-- BODY -->
      <section class="py-14 sm:py-20">
        <div class="mx-auto grid max-w-7xl items-start gap-12 px-4 sm:px-6 lg:grid-cols-[1fr_320px] lg:px-8">
          <div class="min-w-0 space-y-16">
            <div data-reveal>
              <h2 class="border-b-2 border-[#14202A] pb-4 font-['Reem_Kufi'] text-2xl font-bold sm:text-3xl">
                نظرة عامة على الخدمة
              </h2>
              <p class="mt-6 max-w-[70ch] whitespace-pre-line text-base leading-9 text-[#44505A]">
                {{ service.details || service.description }}
              </p>
            </div>

            <div v-if="service.features.length">
              <h2 data-reveal class="border-b-2 border-[#14202A] pb-4 font-['Reem_Kufi'] text-2xl font-bold sm:text-3xl">
                نطاق العمل
              </h2>
              <ul class="grid gap-x-8 sm:grid-cols-2">
                <li
                  v-for="(feat, idx) in service.features"
                  :key="idx"
                  data-reveal
                  class="flex items-start gap-3 border-b border-[#C7D8E1] py-4 text-sm font-semibold leading-7"
                >
                  <i class="pi pi-check mt-2 text-xs text-[#0F6F9E]"></i>
                  <span>{{ feat }}</span>
                </li>
              </ul>
            </div>

            <div>
              <h2 data-reveal class="font-['Reem_Kufi'] text-2xl font-bold sm:text-3xl">كيف نُنجز هذه الخدمة</h2>
              <ol data-steps class="relative mt-8 space-y-8">
                <span data-line class="absolute bottom-0 right-[21px] top-0 w-0.5 origin-top bg-[#2AA9E3]" aria-hidden="true"></span>
                <li v-for="step in process" :key="step.step" data-reveal class="relative flex items-start gap-5">
                  <span class="flex h-11 w-11 shrink-0 items-center justify-center bg-[#14202A] font-['Reem_Kufi'] text-lg font-bold text-[#2AA9E3]">
                    {{ step.step }}
                  </span>
                  <div>
                    <h3 class="font-['Reem_Kufi'] text-lg font-bold">{{ step.title }}</h3>
                    <p class="mt-1 text-sm leading-7 text-[#44505A]">{{ step.description }}</p>
                  </div>
                </li>
              </ol>
            </div>

            <nav v-if="prev || next" class="grid gap-3 sm:grid-cols-2" aria-label="التنقل بين الخدمات">
              <NuxtLink
                v-if="prev"
                :to="`/services/${prev.slug}`"
                class="flex items-center gap-4 border border-[#C7D8E1] bg-white p-5 hover:border-[#14202A]"
              >
                <i class="pi pi-arrow-right text-sm text-[#0F6F9E]"></i>
                <span class="min-w-0">
                  <span class="block text-xs text-[#44505A]">الخدمة السابقة</span>
                  <span class="mt-1 line-clamp-1 text-sm font-bold">{{ prev.title }}</span>
                </span>
              </NuxtLink>
              <NuxtLink
                v-if="next"
                :to="`/services/${next.slug}`"
                class="flex items-center justify-between gap-4 border border-[#C7D8E1] bg-white p-5 hover:border-[#14202A] sm:col-start-2"
              >
                <span class="min-w-0">
                  <span class="block text-xs text-[#44505A]">الخدمة التالية</span>
                  <span class="mt-1 line-clamp-1 text-sm font-bold">{{ next.title }}</span>
                </span>
                <i class="pi pi-arrow-left text-sm text-[#0F6F9E]"></i>
              </NuxtLink>
            </nav>
          </div>

          <aside class="space-y-4 lg:sticky lg:top-24">
            <div data-reveal class="blueprint bg-[#14202A] p-7 text-white">
              <h2 class="font-['Reem_Kufi'] text-xl font-bold leading-relaxed">هل ترغب بالاستفسار عن هذه الخدمة لمشروعك؟</h2>
              <p class="mt-3 text-sm leading-7 text-[#B7CAD6]">فريقنا المتخصص يوفر استشارات مجانية وجداول كميات دقيقة.</p>
              <NuxtLink to="/contact" class="mt-6 flex justify-center bg-[#2AA9E3] px-6 py-4 text-sm font-bold text-[#14202A] hover:bg-white">
                طلب دراسة وتسعير
              </NuxtLink>
            </div>

            <div v-if="others.length" class="border border-[#C7D8E1] bg-white">
              <h2 class="border-b-2 border-[#14202A] px-5 py-4 text-sm font-bold">خدمات أخرى</h2>
              <ul class="divide-y divide-[#C7D8E1]">
                <li v-for="s in others" :key="s.id">
                  <NuxtLink :to="`/services/${s.slug}`" class="flex items-center gap-3 px-5 py-4 text-sm font-bold hover:bg-[#EAF6FC]">
                    <i :class="[s.icon, 'text-[#0F6F9E]']"></i>
                    <span class="line-clamp-1 flex-1">{{ s.title }}</span>
                    <i class="pi pi-angle-left text-xs"></i>
                  </NuxtLink>
                </li>
              </ul>
            </div>

            <NuxtLink to="/services" class="flex items-center justify-between border border-[#14202A] bg-white px-5 py-4 text-sm font-bold hover:bg-[#EAF6FC]">
              <span>العودة لكل الخدمات</span>
              <i class="pi pi-arrow-left text-xs"></i>
            </NuxtLink>
          </aside>
        </div>
      </section>
    </template>
  </main>
</template>

<script setup lang="ts">
import { ref, computed, watch, nextTick, onMounted, onUnmounted } from "vue";
import { useRoute } from "vue-router";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useApiMethods } from "~/composables/useApiMethods";
import { API_ENDPOINTS } from "~/config/endpoints";

const FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1600&q=85";

interface ServiceCard {
  id: string | number;
  slug: string | number;
  title: string;
  description: string;
  details: string;
  image: string;
  icon: string;
  features: string[];
}

// Remount the page whenever the route changes (e.g. /services/a -> /services/b)
definePageMeta({ key: (r) => r.fullPath });

const route = useRoute();
const slug = computed(() => String(route.params.slug));
const { getMethod } = useApiMethods();
const { onImgError } = useImageFallback();
useGsapAnimations();

const service = ref<ServiceCard | null>(null);
const all = ref<ServiceCard[]>([]);
const loading = ref(true);
let requestId = 0; // ignore responses from outdated requests

// w-screen layers include the scrollbar width; clip x-overflow on <body> here only.
useHead({
  title: computed(() =>
    service.value
      ? `${service.value.title} | معراج التشييد للمقاولات العامة`
      : "خدماتنا | معراج التشييد للمقاولات العامة",
  ),
  bodyAttrs: { class: "overflow-x-clip" },
});

const process = [
  { step: 1, title: "الدراسة والاستشارة", description: "تحليل المخططات وتقييم الموقع وتحديد المتطلبات الفنية بدقة." },
  { step: 2, title: "التخطيط والميزانية", description: "جدول زمني مفصل وحساب للكميات وتكلفة واضحة وشفافة." },
  { step: 3, title: "التنفيذ والإشراف", description: "أعمال ميدانية بإشراف هندسي يومي وتقارير دورية لكل مرحلة." },
  { step: 4, title: "التسليم والضمان", description: "فحص الجودة النهائي وتسليم متكامل مع شهادات الضمان المعتمدة." },
];

const isUrl = (v: unknown): v is string =>
  typeof v === "string" && /^(https?:)?\/\/|^\//.test(v);

// Accept { data: {..} }, { data: { data: {..} } } or { data: [{..}] }
const toObject = (res: any): any | null => {
  let d = res?.data;
  if (d && !Array.isArray(d) && d.data && typeof d.data === "object") d = d.data;
  if (Array.isArray(d)) d = d[0];
  return d && typeof d === "object" ? d : null;
};

// Accept [..], { data: [..] } or { items: [..] } response shapes
const toList = (res: any): any[] => {
  const d = res?.data;
  if (Array.isArray(d)) return d;
  if (Array.isArray(d?.data)) return d.data;
  if (Array.isArray(d?.items)) return d.items;
  return [];
};

// Supports both naming styles (titleAr / title, descriptionAr / fullDescription ...)
const normalize = (s: any): ServiceCard => {
  const lead = s.shortDescriptionAr || s.shortDescription || "";
  const full =
    s.fullDescriptionAr || s.fullDescription || s.descriptionAr || s.description || "";
  return {
    id: s.id,
    slug: s.slug || s.id,
    title: s.titleAr || s.title || "",
    description: lead || full,
    details: lead && full && full !== lead ? full : "",
    image: s.coverImage || (isUrl(s.icon) ? s.icon : ""),
    icon: typeof s.icon === "string" && s.icon.startsWith("pi") ? s.icon : "pi pi-cog",
    features: Array.isArray(s.features) ? s.features : [],
  };
};

const fetchService = async () => {
  const current = ++requestId;
  loading.value = true;

  try {
    const res = await getMethod(API_ENDPOINTS.PUBLIC.SERVICE_BY_SLUG(slug.value));
    if (current !== requestId) return;
    // getMethod swallows errors and returns null
    if (res === null) throw new Error("service request failed");
    const obj = toObject(res);
    service.value = obj ? normalize(obj) : null;
  } catch (err) {
    if (current !== requestId) return;
    console.error("Failed to load service:", err);
    service.value = null;
  } finally {
    if (current === requestId) loading.value = false;
  }
};

// the full list powers "other services" and previous / next navigation
const fetchAll = async () => {
  try {
    const res = await getMethod(API_ENDPOINTS.PUBLIC.SERVICES);
    if (res === null) return;
    all.value = toList(res)
      .filter((s) => s.active !== false)
      .sort((a, b) => (a.order ?? 0) - (b.order ?? 0))
      .map(normalize);
  } catch (err) {
    console.error("Failed to load services list:", err);
  }
};

const currentIndex = computed(() =>
  all.value.findIndex((s) => String(s.slug) === slug.value),
);
const prev = computed(() =>
  currentIndex.value > 0 ? all.value[currentIndex.value - 1] : null,
);
const next = computed(() =>
  currentIndex.value >= 0 && currentIndex.value < all.value.length - 1
    ? all.value[currentIndex.value + 1]
    : null,
);
const others = computed(() =>
  all.value.filter((s) => String(s.slug) !== slug.value).slice(0, 5),
);

const facts = computed(() => [
  { icon: "pi-check-circle", label: "نوع الخدمة", value: "مجال من مجالات الشركة" },
  {
    icon: "pi-list",
    label: "بنود نطاق العمل",
    value: service.value?.features.length
      ? `${service.value.features.length} بنود`
      : "حسب المشروع",
  },
  { icon: "pi-shield", label: "المعايير", value: "مواصفات المشاريع والمعايير المعتمدة" },
]);

/* ---------- GSAP animations ---------- */

const root = ref<HTMLElement | null>(null);
let ctx: gsap.Context | undefined;

const animatePage = () => {
  gsap.from("[data-hero]", { y: 32, autoAlpha: 0, duration: 0.8, stagger: 0.12, ease: "power3.out" });
  gsap.fromTo(
    "[data-cover]",
    { clipPath: "inset(0% 0% 0% 100%)" },
    { clipPath: "inset(0% 0% 0% 0%)", duration: 1.1, ease: "power3.inOut" },
  );
  gsap.from("[data-cover] img", { scale: 1.2, duration: 1.6, ease: "power2.out" });
  gsap.from("[data-fact]", { y: 20, autoAlpha: 0, duration: 0.5, stagger: 0.1, delay: 0.5 });

  gsap.set("[data-reveal]", { y: 32, autoAlpha: 0 });
  ScrollTrigger.batch("[data-reveal]", {
    start: "top 90%",
    once: true,
    onEnter: (els) =>
      gsap.to(els, { y: 0, autoAlpha: 1, duration: 0.6, stagger: 0.08, ease: "power3.out" }),
  });

  // timeline line grows as you read the steps
  gsap.from("[data-line]", {
    scaleY: 0,
    ease: "none",
    scrollTrigger: { trigger: "[data-steps]", start: "top 80%", end: "bottom 60%", scrub: true },
  });
};

watch(loading, async (isLoading) => {
  ctx?.revert();
  if (isLoading) return;
  await nextTick();
  if (!service.value || !root.value) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  ctx = gsap.context(animatePage, root.value);
});

// the services list can arrive later and change the page height
watch(all, () => ScrollTrigger.refresh(), { flush: "post" });

watch(slug, () => fetchService());

onMounted(() => {
  gsap.registerPlugin(ScrollTrigger);
  fetchService();
  fetchAll();
});

onUnmounted(() => ctx?.revert());
</script>

<style scoped>
/* blueprint paper: major 120px grid + minor 24px grid */
.blueprint {
  background-image:
    linear-gradient(rgba(42, 169, 227, 0.12) 1px, transparent 1px),
    linear-gradient(90deg, rgba(42, 169, 227, 0.12) 1px, transparent 1px),
    linear-gradient(rgba(42, 169, 227, 0.05) 1px, transparent 1px),
    linear-gradient(90deg, rgba(42, 169, 227, 0.05) 1px, transparent 1px);
  background-size: 120px 120px, 120px 120px, 24px 24px, 24px 24px;
}

a:focus-visible,
button:focus-visible {
  outline: 2px solid #2aa9e3;
  outline-offset: 2px;
}
</style>