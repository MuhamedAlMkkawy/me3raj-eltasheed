
<template>
  <main
    ref="root"
    dir="rtl"
    class="construction-page relative w-full overflow-hidden font-body text-[#202A30]"
  >
    <!-- HERO -->
    <section class="hero-section relative isolate overflow-hidden">
      <div class="hero-background absolute inset-0">
        <div class="hero-grid absolute inset-0"></div>
        <div class="hero-glow absolute inset-0"></div>
      </div>

      <!-- Three.js canvas -->
      <div
        ref="threeContainer"
        class="three-scene pointer-events-none absolute inset-0 z-0"
        aria-hidden="true"
      ></div>

      <div class="hero-overlay absolute inset-0 z-[1]"></div>

      <div class="relative z-10 mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12">
        <nav class="flex items-center gap-3 pt-8 text-xs text-white/50">
          <NuxtLink to="/" class="transition hover:text-[#42B9ED]">
            الرئيسية
          </NuxtLink>
          <i class="pi pi-angle-left text-[10px]"></i>
          <span class="font-semibold text-[#42B9ED]">خدماتنا</span>
        </nav>

        <div class="grid min-h-[680px] items-center gap-10 py-20 lg:grid-cols-[1.1fr_0.9fr] lg:py-24">
          <div class="hero-content max-w-3xl">
            <div class="hero-label mb-8 inline-flex items-center gap-3 border border-white/15 bg-white/[0.04] px-4 py-2.5 backdrop-blur-md">
              <span class="h-2 w-2 animate-pulse rounded-full bg-[#42B9ED]"></span>
              <span class="text-[11px] font-semibold tracking-[0.12em] text-white/75">
                معراج التشييد للمقاولات العامة
              </span>
            </div>

            <h1
              data-hero
              class="font-heading text-4xl font-bold leading-[1.65] text-white sm:text-5xl lg:text-[68px]"
            >
              نبني المستقبل
              <span class="hero-heading-accent">
                من أساسه.
              </span>
            </h1>

            <p
              data-hero
              class="mt-7 max-w-xl text-sm leading-9 text-[#C7D8E1] sm:text-base"
            >
              نقدم حلولاً متكاملة في المقاولات العامة والإنشاءات والتشطيبات،
              نجمع فيها بين الخبرة الهندسية ودقة التنفيذ لنحول رؤيتك إلى واقع
              بأعلى معايير الجودة والاحترافية.
            </p>

            <div data-hero class="mt-10 flex flex-wrap items-center gap-4">
              <NuxtLink
                to="/contact"
                class="hero-primary-button group inline-flex items-center gap-4 px-7 py-4 text-sm font-bold"
              >
                ابدأ مشروعك معنا
                <i class="pi pi-arrow-left text-xs transition-transform group-hover:-translate-x-1"></i>
              </NuxtLink>

              <a
                href="#services"
                class="inline-flex items-center gap-3 border border-white/20 px-7 py-4 text-sm font-semibold text-white transition hover:border-[#42B9ED] hover:bg-white/5"
              >
                استكشف خدماتنا
                <i class="pi pi-angle-down text-xs text-[#42B9ED]"></i>
              </a>
            </div>

            <div data-hero class="mt-16 flex flex-wrap gap-x-12 gap-y-6 border-t border-white/10 pt-8">
              <div>
                <span class="block font-heading text-2xl font-bold text-white">
                  01
                </span>
                <span class="mt-1 block text-xs text-white/45">جودة التنفيذ</span>
              </div>
              <div>
                <span class="block font-heading text-2xl font-bold text-white">
                  02
                </span>
                <span class="mt-1 block text-xs text-white/45">دقة التخطيط</span>
              </div>
              <div>
                <span class="block font-heading text-2xl font-bold text-white">
                  03
                </span>
                <span class="mt-1 block text-xs text-white/45">التزام بالمواعيد</span>
              </div>
            </div>
          </div>

          <!-- Decorative architectural information -->
          <div class="hero-side hidden lg:flex lg:flex-col lg:items-end">
            <div class="hero-coordinate">
              <span class="text-[#42B9ED]">MRJ / ENGINEERING</span>
              <span>24°42' N — 46°40' E</span>
            </div>

            <div class="hero-blueprint relative isolate mt-8 flex h-[360px] w-full max-w-[490px] flex-col justify-between overflow-hidden border border-white/10 bg-white/[0.025] p-7 backdrop-blur-sm">
              <img
                :src="demoServiceImage('concrete-works')"
                alt=""
                aria-hidden="true"
                class="absolute inset-0 z-0 h-full w-full object-cover opacity-25"
              />
              <div class="relative z-10 flex items-center justify-between">
                <span class="text-[10px] tracking-[0.2em] text-white/40">ARCHITECTURAL DESIGN</span>
                <i class="pi pi-plus text-xs text-[#42B9ED]"></i>
              </div>

              <div class="relative z-10 flex flex-1 items-center justify-center">
                <svg viewBox="0 0 420 230" class="w-full" fill="none">
                  <g stroke="#42B9ED" stroke-width="1.2">
                    <path d="M35 185L210 80L385 185L210 220L35 185Z" opacity=".8"/>
                    <path d="M35 185V100L210 10L385 100V185" opacity=".7"/>
                    <path d="M210 10V80M35 100L210 175L385 100"/>
                    <path d="M95 130V175M145 158V203M275 158V203M325 130V175" opacity=".5"/>
                    <path d="M95 130L210 62L325 130M145 158L210 120L275 158" opacity=".4"/>
                    <path d="M210 80V220" stroke-dasharray="4 5" opacity=".45"/>
                  </g>
                  <g stroke="#C7D8E1" stroke-width=".7" opacity=".5">
                    <path d="M35 195H385M25 100V185M395 100V185"/>
                    <path d="M35 198V204M385 198V204"/>
                  </g>
                  <circle cx="210" cy="80" r="4" fill="#42B9ED"/>
                </svg>
              </div>

              <div class="relative z-10 flex items-center justify-between border-t border-white/10 pt-5 text-[9px] tracking-[0.15em] text-white/35">
                <span>PROJECT / 001</span>
                <span>BUILDING TOMORROW</span>
                <span>MRJ © 2026</span>
              </div>
            </div>

            <div class="mt-5 flex items-center gap-3 text-[10px] tracking-wider text-white/35">
              <span class="h-px w-12 bg-[#42B9ED]"></span>
              <span>ENGINEERING · CONSTRUCTION · DEVELOPMENT</span>
            </div>
          </div>
        </div>
      </div>

      <div class="hero-bottom-line absolute bottom-0 left-0 right-0 z-10 h-[3px]"></div>
    </section>

    <!-- SERVICES NAVIGATION -->
    <nav
      v-if="!loading && !error && services.length"
      class="services-nav sticky top-0 z-30 border-b border-[#E3E9EC] bg-white/95 backdrop-blur-xl"
      aria-label="فهرس الخدمات"
    >
      <div class="mx-auto flex max-w-[1600px] items-center gap-2 overflow-x-auto px-5 sm:px-8 lg:px-12">
        <span class="hidden shrink-0 pl-5 text-[10px] font-bold tracking-widest text-[#8B969D] lg:block">
          خدماتنا
        </span>

        <button
          v-for="service in services"
          :key="service.id"
          type="button"
          class="service-nav-item flex shrink-0 items-center gap-3 border-b-2 border-transparent px-5 py-5 text-xs font-bold transition-all"
          @click="goTo(service.id)"
        >
          <i :class="[service.icon, 'text-[#1686B7]']"></i>
          {{ service.title }}
        </button>
      </div>
    </nav>

    <!-- INTRO -->
    <section id="services" class="relative overflow-hidden bg-[#F4F6F7] py-20 sm:py-28">
      <div class="section-watermark pointer-events-none absolute -left-12 top-10 select-none font-heading text-[180px] font-bold leading-none text-[#202A30]/[0.025]">
        01
      </div>

      <div class="relative mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12">
        <div class="section-intro grid gap-8 lg:grid-cols-[1fr_1fr] lg:items-end">
          <div>
            <div class="section-kicker">
              <span></span>
              WHAT WE DO
            </div>

            <h2 class="mt-6 max-w-2xl font-heading text-3xl font-bold leading-[1.6] text-[#202A30] sm:text-5xl">
              حلول هندسية متكاملة
              <span class="text-[#1686B7]">لكل مرحلة من مشروعك.</span>
            </h2>
          </div>

          <p class="max-w-xl text-sm leading-9 text-[#69767E] lg:mr-auto">
            من التخطيط الأولي وحتى تسليم المشروع، نوفر مجموعة متكاملة من خدمات
            المقاولات التي تلبي احتياجات المشاريع السكنية والتجارية بمستوى
            عالٍ من الجودة والاحترافية.
          </p>
        </div>

        <!-- LOADING -->
        <div v-if="loading" class="mt-16 grid gap-8 lg:grid-cols-2" aria-label="جارٍ التحميل">
          <div v-for="n in 2" :key="n" class="overflow-hidden bg-white">
            <div class="aspect-[16/10] animate-pulse bg-[#DCE4E8]"></div>
            <div class="space-y-4 p-8">
              <div class="h-7 w-1/2 animate-pulse bg-[#E4EAED]"></div>
              <div class="h-4 w-full animate-pulse bg-[#E4EAED]"></div>
              <div class="h-4 w-3/4 animate-pulse bg-[#E4EAED]"></div>
            </div>
          </div>
        </div>

        <!-- ERROR -->
        <div v-else-if="error" class="mt-16 border border-[#E0E7EB] bg-white px-6 py-20 text-center">
          <div class="mx-auto flex h-16 w-16 items-center justify-center bg-[#EDF5F8] text-[#1686B7]">
            <i class="pi pi-exclamation-circle text-2xl"></i>
          </div>
          <h3 class="mt-6 font-heading text-xl font-bold">
            تعذر تحميل الخدمات
          </h3>
          <p class="mt-3 text-sm text-[#69767E]">
            حدث خطأ أثناء تحميل البيانات. يرجى المحاولة مرة أخرى.
          </p>
          <button
            type="button"
            class="mt-7 bg-[#202A30] px-8 py-3.5 text-sm font-bold text-white transition hover:bg-[#1686B7]"
            @click="fetchServices"
          >
            إعادة المحاولة
          </button>
        </div>

        <!-- EMPTY -->
        <div v-else-if="services.length === 0" class="mt-16 border border-dashed border-[#C9D4DA] bg-white px-6 py-20 text-center">
          <i class="pi pi-building text-4xl text-[#1686B7]"></i>
          <h3 class="mt-6 font-heading text-xl font-bold">
            لا توجد خدمات حالياً
          </h3>
          <p class="mt-3 text-sm text-[#69767E]">
            نعمل على تحديث قائمة خدماتنا. يرجى زيارة الصفحة مرة أخرى لاحقاً.
          </p>
        </div>

        <!-- SERVICES -->
        <div v-else class="mt-16 space-y-24 sm:mt-24 sm:space-y-36">
          <article
            v-for="(service, index) in services"
            :id="`service-${service.id}`"
            :key="service.id"
            data-service
            class="service-layout grid scroll-mt-28 items-center gap-8 lg:grid-cols-2 lg:gap-16"
          >
            <!-- IMAGE -->
            <div
              data-service-image
              class="service-image group relative aspect-[16/11] overflow-hidden bg-[#202A30]"
              :class="index % 2 ? 'lg:order-2' : ''"
            >
              <img
                :src="service.image || FALLBACK_IMAGE"
                :alt="service.title"
                loading="lazy"
                class="service-photo h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                @error="onImgError"
              />

              <div class="absolute inset-0 bg-gradient-to-t from-[#111B22]/70 via-transparent to-[#111B22]/10"></div>

              <div class="absolute right-0 top-0 flex items-center gap-3 bg-[#1686B7] px-5 py-4 text-white">
                <i :class="[service.icon, 'text-lg']"></i>
                <span class="text-[10px] font-bold tracking-widest">MRJ / SERVICES</span>
              </div>

              <div class="absolute bottom-0 right-0 left-0 flex items-end justify-between p-7 text-white sm:p-9">
                <div>
                  <span class="text-[10px] tracking-[0.2em] text-white/60">
                    SERVICE / {{ String(index + 1).padStart(2, '0') }}
                  </span>
                  <h3 class="mt-2 font-heading text-2xl font-bold sm:text-3xl">
                    {{ service.title }}
                  </h3>
                </div>

                <span class="flex h-12 w-12 items-center justify-center border border-white/30 bg-white/10 backdrop-blur-sm">
                  <i class="pi pi-arrow-up-left text-sm"></i>
                </span>
              </div>

              <div class="image-corner absolute bottom-0 right-0 h-1 w-24 bg-[#42B9ED]"></div>
            </div>

            <!-- CONTENT -->
            <div class="service-content" :class="index % 2 ? 'lg:order-1' : ''">
              <div class="mb-6 flex items-center gap-3">
                <span class="h-px w-9 bg-[#1686B7]"></span>
                <span class="text-[10px] font-bold tracking-[0.2em] text-[#1686B7]">
                  OUR EXPERTISE / {{ String(index + 1).padStart(2, '0') }}
                </span>
              </div>

              <h2 class="font-heading text-3xl font-bold leading-[1.6] text-[#202A30] sm:text-4xl">
                {{ service.title }}
              </h2>

              <p class="mt-5 text-base font-semibold leading-9 text-[#1686B7]">
                {{ service.description }}
              </p>

              <p v-if="service.details" class="mt-4 text-sm leading-9 text-[#69767E]">
                {{ service.details }}
              </p>

              <div v-if="service.features.length" class="mt-9">
                <div class="flex items-center justify-between border-b border-[#DCE3E7] pb-4">
                  <h3 class="text-sm font-bold text-[#202A30]">
                    نطاق العمل
                  </h3>
                  <span class="text-[9px] tracking-widest text-[#A1ADB4]">
                    SCOPE OF WORK
                  </span>
                </div>

                <ul class="mt-2">
                  <li
                    v-for="(feature, featureIndex) in service.features"
                    :key="feature"
                    class="service-feature flex items-start gap-4 border-b border-[#E5EAED] py-4 text-sm leading-7 text-[#53616A]"
                  >
                    <span class="mt-1 flex h-6 w-6 shrink-0 items-center justify-center bg-[#E7F3F8] text-[#1686B7]">
                      <i class="pi pi-check text-[10px]"></i>
                    </span>
                    <span>{{ feature }}</span>
                    <span class="mr-auto text-[10px] text-[#B4BEC4]">
                      {{ String(featureIndex + 1).padStart(2, '0') }}
                    </span>
                  </li>
                </ul>
              </div>

              <div class="mt-9 flex flex-wrap gap-3">
                <NuxtLink
                  :to="`/services/${service.slug}`"
                  class="group inline-flex items-center gap-4 bg-[#202A30] px-7 py-4 text-xs font-bold text-white transition hover:bg-[#1686B7]"
                >
                  تفاصيل الخدمة
                  <i class="pi pi-arrow-left text-[10px] transition-transform group-hover:-translate-x-1"></i>
                </NuxtLink>

                <NuxtLink
                  to="/contact"
                  class="inline-flex items-center gap-3 border border-[#CBD5DA] bg-white px-7 py-4 text-xs font-bold text-[#202A30] transition hover:border-[#1686B7] hover:text-[#1686B7]"
                >
                  طلب تسعير
                  <i class="pi pi-file-edit text-xs"></i>
                </NuxtLink>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>

    <!-- PROCESS -->
    <section data-process class="process-section relative overflow-hidden bg-[#202A30] py-24 sm:py-32">
      <div class="process-grid pointer-events-none absolute inset-0"></div>

      <div class="relative mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12">
        <div class="process-heading mb-16 flex flex-col justify-between gap-7 lg:flex-row lg:items-end">
          <div>
            <div class="section-kicker section-kicker-light">
              <span></span>
              OUR WORKFLOW
            </div>
            <h2 class="mt-6 font-heading text-3xl font-bold leading-relaxed text-white sm:text-5xl">
              كيف نمضي بمشروعك
              <span class="text-[#42B9ED]">نحو الإنجاز؟</span>
            </h2>
          </div>

          <p class="max-w-md text-sm leading-9 text-[#AAB8C1]">
            نعتمد منهجية عمل واضحة ومنظمة تضمن إدارة المشروع بكفاءة، <br>
            من الفكرة الأولى وحتى التسليم النهائي.
          </p>
        </div>

        <div data-process-bar class="relative mb-12 h-px bg-white/10">
          <div class="process-progress absolute right-0 top-0 h-full w-full origin-right bg-[#42B9ED]"></div>
        </div>

        <ol class="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <li
            v-for="step in process"
            :key="step.step"
            data-process-step
            class="process-card relative border border-white/10 bg-white/[0.035] p-7 transition duration-300 hover:-translate-y-2 hover:border-[#42B9ED]/60 hover:bg-white/[0.07]"
          >
            <div class="flex items-center justify-between">
              <span class="font-heading text-5xl font-bold text-[#42B9ED]">
                {{ String(step.step).padStart(2, '0') }}
              </span>
              <span class="flex h-11 w-11 items-center justify-center border border-white/10 text-[#42B9ED]">
                <i :class="step.icon"></i>
              </span>
            </div>

            <h3 class="mt-9 font-heading text-lg font-bold text-white">
              {{ step.title }}
            </h3>

            <p class="mt-4 text-xs leading-8 text-[#AAB8C1]">
              {{ step.description }}
            </p>

            <div class="mt-8 h-[2px] w-9 bg-[#42B9ED] transition-all duration-500 group-hover:w-full"></div>
          </li>
        </ol>
      </div>
    </section>

    <!-- CTA -->
    <section class="cta-section relative isolate overflow-hidden py-24 sm:py-32 my-0.5">
      <div class="cta-grid pointer-events-none absolute inset-0"></div>

      <div class="relative mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12">
        <div data-cta class="grid items-center gap-12 lg:grid-cols-[1fr_auto]">
          <div class="max-w-3xl">
            <div class="section-kicker">
              <span></span>
              LET'S BUILD SOMETHING GREAT
            </div>

            <h2 class="mt-7 font-heading text-3xl font-bold leading-[1.7] text-white sm:text-5xl">
              مشروعك القادم يبدأ
              <span class="text-[#42B9ED]">بخطوة واحدة.</span>
            </h2>

            <p class="mt-5 max-w-2xl text-sm leading-9 text-[#B7C4CB]">
              أرسل لنا مخططاتك ومتطلبات مشروعك، ودع فريقنا الهندسي يساعدك
              في تحويلها إلى خطة تنفيذ واضحة وعرض سعر مناسب.
            </p>
          </div>

          <div class="flex flex-col gap-4 sm:flex-row lg:flex-col">
            <NuxtLink
              to="/contact"
              class="group inline-flex min-w-[230px] items-center justify-between gap-5 bg-[#42B9ED] px-7 py-5 text-sm font-bold text-[#14232C] transition hover:bg-white"
            >
              طلب تسعير واستشارة
              <i class="pi pi-arrow-left text-xs transition-transform group-hover:-translate-x-1"></i>
            </NuxtLink>

            <NuxtLink
              to="/"
              class="inline-flex items-center justify-between gap-5 border border-white/20 px-7 py-5 text-sm font-semibold text-white transition hover:border-[#42B9ED]"
            >
              العودة للرئيسية
              <i class="pi pi-home text-xs"></i>
            </NuxtLink>
          </div>
        </div>

        <div class="mt-20 flex flex-wrap items-center justify-between gap-5 border-t border-white/10 pt-7 text-[10px] tracking-widest text-white/35">
          <span>معراج التشييد للمقاولات العامة</span>
          <span>ENGINEERING THE FUTURE</span>
        </div>
      </div>
    </section>
  </main>
</template>

<script setup lang="ts">
import { ref, watch, nextTick, onMounted, onUnmounted } from "vue";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import * as THREE from "three";

import { useApiMethods } from "~/composables/useApiMethods";
import { API_ENDPOINTS } from "~/config/endpoints";
import { demoServiceImage } from "~/utils/demoImages";

definePageMeta({
  key: (r) => r.fullPath,
});

useHead({
  title: "خدمات المقاولات العامة والإنشاءات | معراج التشييد",
  bodyAttrs: {
    class: "overflow-x-clip",
  },
});

const FALLBACK_IMAGE = demoServiceImage("");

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

const { getMethod } = useApiMethods();
const { onImgError } = useImageFallback();

const root = ref<HTMLElement | null>(null);
const threeContainer = ref<HTMLElement | null>(null);

const services = ref<ServiceCard[]>([]);
const loading = ref(true);
const error = ref(false);

const process = [
  {
    step: 1,
    title: "الدراسة والاستشارة",
    description:
      "تحليل المخططات الهندسية وتقييم الموقع وتحديد المتطلبات الفنية بدقة.",
    icon: "pi pi-search",
  },
  {
    step: 2,
    title: "التخطيط والميزانية",
    description:
      "إعداد الجدول الزمني المفصل وحساب الكميات وتحديد التكلفة بشفافية.",
    icon: "pi pi-chart-bar",
  },
  {
    step: 3,
    title: "التنفيذ والإشراف",
    description:
      "بدء الأعمال مع إشراف هندسي وتقارير دورية لمتابعة كل مرحلة.",
    icon: "pi pi-building",
  },
  {
    step: 4,
    title: "التسليم والضمان",
    description:
      "فحص الجودة النهائي وتسليم المشروع متكاملاً مع شهادات الضمان.",
    icon: "pi pi-verified",
  },
];

const isUrl = (v: unknown): v is string =>
  typeof v === "string" && /^(https?:)?\/\/|^\//.test(v);

const toList = (res: any): any[] => {
  const d = res?.data;

  if (Array.isArray(d)) return d;
  if (Array.isArray(d?.data)) return d.data;
  if (Array.isArray(d?.items)) return d.items;

  return [];
};

const normalize = (s: any): ServiceCard => {
  const lead =
    s.shortDescriptionAr ||
    s.shortDescription ||
    s.descriptionAr ||
    s.description ||
    "";

  const full = s.fullDescriptionAr || s.fullDescription || "";

  return {
    id: s.id,
    slug: s.slug || s.id,
    title: s.titleAr || s.title || "",
    description: lead || full,
    details: lead && full && full !== lead ? full : "",
    image:
      s.coverImage ||
      (isUrl(s.icon) ? s.icon : "") ||
      demoServiceImage(String(s.slug || s.id)),
    icon:
      typeof s.icon === "string" && s.icon.startsWith("pi")
        ? s.icon
        : "pi pi-cog",
    features: Array.isArray(s.features) ? s.features : [],
  };
};

const fetchServices = async () => {
  loading.value = true;
  error.value = false;

  try {
    const res = await getMethod(API_ENDPOINTS.PUBLIC.SERVICES);

    if (res === null) {
      throw new Error("Services request failed");
    }

    services.value = toList(res)
      .filter((s) => s.active !== false)
      .sort((a, b) => (a.order ?? 0) - (b.order ?? 0))
      .map(normalize);
  } catch (err) {
    console.error("Failed to load services:", err);
    services.value = [];
    error.value = true;
  } finally {
    loading.value = false;
  }
};

/* ==========================================
   NAVIGATION
========================================== */

const reducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const goTo = (id: string | number) => {
  const element = document.getElementById(`service-${id}`);

  element?.scrollIntoView({
    behavior: reducedMotion() ? "auto" : "smooth",
    block: "start",
  });
};

/* ==========================================
   THREE.JS ARCHITECTURAL SCENE
========================================== */

let renderer: THREE.WebGLRenderer | null = null;
let scene: THREE.Scene | null = null;
let camera: THREE.PerspectiveCamera | null = null;
let animationFrame = 0;
let buildingGroup: THREE.Group | null = null;
let resizeObserver: ResizeObserver | null = null;
let mouseX = 0;
let mouseY = 0;
let targetMouseX = 0;
let targetMouseY = 0;

const disposeThree = () => {
  if (animationFrame) {
    cancelAnimationFrame(animationFrame);
    animationFrame = 0;
  }

  if (resizeObserver) {
    resizeObserver.disconnect();
    resizeObserver = null;
  }

  if (scene) {
    scene.traverse((object) => {
      if (object instanceof THREE.Mesh) {
        object.geometry.dispose();

        const materials = Array.isArray(object.material)
          ? object.material
          : [object.material];

        materials.forEach((material) => material.dispose());
      }
    });
  }

  renderer?.dispose();
  renderer?.domElement.remove();

  renderer = null;
  scene = null;
  camera = null;
  buildingGroup = null;
};

const createThreeScene = () => {
  if (!threeContainer.value || reducedMotion()) return;

  disposeThree();

  const container = threeContainer.value;
  const width = container.clientWidth;
  const height = container.clientHeight;

  if (!width || !height) return;

  scene = new THREE.Scene();

  camera = new THREE.PerspectiveCamera(
    38,
    width / height,
    0.1,
    100
  );

  camera.position.set(7, 5, 10);
  camera.lookAt(0, 1.5, 0);

  try {
    renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: "low-power",
    });
  } catch (err) {
    console.warn("WebGL is unavailable:", err);
    return;
  }

  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
  renderer.setSize(width, height);
  renderer.setClearColor(0x14232c, 0);

  container.appendChild(renderer.domElement);

  // Lighting
  const ambientLight = new THREE.AmbientLight(0xffffff, 1.2);
  scene.add(ambientLight);

  const mainLight = new THREE.DirectionalLight(0x42b9ed, 2.5);
  mainLight.position.set(5, 8, 5);
  scene.add(mainLight);

  const fillLight = new THREE.PointLight(0x1686b7, 12, 20);
  fillLight.position.set(-5, 2, -3);
  scene.add(fillLight);

  buildingGroup = new THREE.Group();
  scene.add(buildingGroup);

  const lineMaterial = new THREE.LineBasicMaterial({
    color: 0x42b9ed,
    transparent: true,
    opacity: 0.7,
  });

  const highlightMaterial = new THREE.LineBasicMaterial({
    color: 0xc7d8e1,
    transparent: true,
    opacity: 0.3,
  });

  // Main architectural building
  const buildingGeometry = new THREE.BoxGeometry(3.4, 4.5, 2.8);

  const buildingEdges = new THREE.EdgesGeometry(buildingGeometry);

  const building = new THREE.LineSegments(
    buildingEdges,
    lineMaterial
  );

  building.position.y = 2.25;
  buildingGroup.add(building);

  // Horizontal floor levels
  for (let y = 0.8; y < 4.5; y += 0.9) {
    const geometry = new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(-1.7, y, 1.4),
      new THREE.Vector3(1.7, y, 1.4),
    ]);

    buildingGroup.add(
      new THREE.Line(geometry, highlightMaterial)
    );
  }

  // Vertical structural columns
  const columnPositions = [
    [-1.7, -1.4],
    [1.7, -1.4],
    [-1.7, 1.4],
    [1.7, 1.4],
  ];

  columnPositions.forEach(([x, z]) => {
    const geometry = new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(x, 0, z),
      new THREE.Vector3(x, 4.5, z),
    ]);

    buildingGroup!.add(
      new THREE.Line(geometry, highlightMaterial)
    );
  });

  // Foundation platform
  const foundationGeometry = new THREE.BoxGeometry(4.6, 0.08, 3.8);

  const foundationEdges = new THREE.EdgesGeometry(foundationGeometry);

  const foundation = new THREE.LineSegments(
    foundationEdges,
    lineMaterial
  );

  foundation.position.y = -0.08;
  buildingGroup.add(foundation);

  // Construction crane structure
  const craneGroup = new THREE.Group();

  const craneMaterial = new THREE.LineBasicMaterial({
    color: 0x42b9ed,
    transparent: true,
    opacity: 0.65,
  });

  const addCraneLine = (
    start: THREE.Vector3,
    end: THREE.Vector3
  ) => {
    const geometry = new THREE.BufferGeometry().setFromPoints([
      start,
      end,
    ]);

    craneGroup.add(new THREE.Line(geometry, craneMaterial));
  };

  addCraneLine(
    new THREE.Vector3(2.8, 0, -0.8),
    new THREE.Vector3(2.8, 6.5, -0.8)
  );

  addCraneLine(
    new THREE.Vector3(2.8, 6.5, -0.8),
    new THREE.Vector3(-1, 6.5, -0.8)
  );

  addCraneLine(
    new THREE.Vector3(2.8, 6.5, -0.8),
    new THREE.Vector3(3.9, 6.5, -0.8)
  );

  addCraneLine(
    new THREE.Vector3(2.8, 6.5, -0.8),
    new THREE.Vector3(2.8, 7.2, -0.8)
  );

  addCraneLine(
    new THREE.Vector3(2.8, 7.2, -0.8),
    new THREE.Vector3(2.8, 6.5, -0.8)
  );

  addCraneLine(
    new THREE.Vector3(2.8, 6.5, -0.8),
    new THREE.Vector3(-1, 6.5, -0.8)
  );

  addCraneLine(
    new THREE.Vector3(-1, 6.5, -0.8),
    new THREE.Vector3(-0.65, 6.15, -0.8)
  );

  addCraneLine(
    new THREE.Vector3(-0.65, 6.15, -0.8),
    new THREE.Vector3(-0.3, 6.5, -0.8)
  );

  // Crane hook
  addCraneLine(
    new THREE.Vector3(-0.5, 6.5, -0.8),
    new THREE.Vector3(-0.5, 5.1, -0.8)
  );

  craneGroup.position.set(0, 0, 0);
  buildingGroup.add(craneGroup);

  // Ground grid
  const grid = new THREE.GridHelper(
    18,
    30,
    0x1686b7,
    0x42b9ed
  );

  grid.position.y = -0.12;
  const gridMaterial = grid.material as THREE.Material;

  gridMaterial.transparent = true;
  gridMaterial.opacity = 0.16;

  buildingGroup.add(grid);

  // Floating structural markers
  const markerGeometry = new THREE.SphereGeometry(0.045, 12, 12);

  const markerMaterial = new THREE.MeshBasicMaterial({
    color: 0x42b9ed,
  });

  [
    [-1.7, 4.5, 1.4],
    [1.7, 4.5, 1.4],
    [-1.7, 0, -1.4],
    [1.7, 0, -1.4],
  ].forEach(([x, y, z]) => {
    const marker = new THREE.Mesh(markerGeometry, markerMaterial);

    marker.position.set(x, y, z);
    buildingGroup!.add(marker);
  });

  buildingGroup.position.x = 0.4;
  buildingGroup.position.y = -0.7;

  const onPointerMove = (event: MouseEvent) => {
    targetMouseX = (event.clientX / window.innerWidth - 0.5) * 0.35;
    targetMouseY = (event.clientY / window.innerHeight - 0.5) * 0.2;
  };

  window.addEventListener("mousemove", onPointerMove);

  resizeObserver = new ResizeObserver(() => {
    if (!camera || !renderer || !container.isConnected) return;

    const newWidth = container.clientWidth;
    const newHeight = container.clientHeight;

    if (!newWidth || !newHeight) return;

    camera.aspect = newWidth / newHeight;
    camera.updateProjectionMatrix();

    renderer.setSize(newWidth, newHeight);
  });

  resizeObserver.observe(container);

  const animate = () => {
    animationFrame = requestAnimationFrame(animate);

    if (!renderer || !scene || !camera || !buildingGroup) return;

    mouseX += (targetMouseX - mouseX) * 0.025;
    mouseY += (targetMouseY - mouseY) * 0.025;

    buildingGroup.rotation.y = Math.sin(Date.now() * 0.0002) * 0.08 + mouseX;
    buildingGroup.rotation.x = mouseY;
    buildingGroup.position.y = -0.7 + Math.sin(Date.now() * 0.0007) * 0.06;

    renderer.render(scene, camera);
  };

  animate();

  // Store listener cleanup
  cleanupPointer = () => {
    window.removeEventListener("mousemove", onPointerMove);
  };
};

let cleanupPointer: (() => void) | null = null;

/* ==========================================
   GSAP ANIMATIONS
========================================== */

let gsapContext: gsap.Context | undefined;

const animatePage = () => {
  if (!root.value || reducedMotion()) return;

  gsapContext?.revert();

  gsap.registerPlugin(ScrollTrigger);

  gsapContext = gsap.context(() => {
    // Hero
    gsap.from("[data-hero]", {
      y: 35,
      autoAlpha: 0,
      duration: 1,
      stagger: 0.16,
      ease: "power3.out",
      delay: 0.15,
    });

    gsap.from(".hero-label", {
      y: 15,
      autoAlpha: 0,
      duration: 0.8,
      ease: "power3.out",
    });

    gsap.from(".hero-blueprint", {
      y: 35,
      autoAlpha: 0,
      scale: 0.96,
      duration: 1.2,
      ease: "power3.out",
      delay: 0.35,
    });

    // Intro
    gsap.from(".section-intro > *", {
      y: 35,
      autoAlpha: 0,
      duration: 0.8,
      stagger: 0.15,
      ease: "power3.out",
      scrollTrigger: {
        trigger: ".section-intro",
        start: "top 80%",
        once: true,
      },
    });

    // Service sections
    gsap.utils.toArray<HTMLElement>("[data-service]").forEach((section) => {
      const image = section.querySelector("[data-service-image]");
      const content = section.querySelector(".service-content");
      const photo = section.querySelector(".service-photo");

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top 75%",
          once: true,
        },
      });

      tl.fromTo(
        image,
        {
          clipPath: "inset(0% 0% 0% 100%)",
        },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          duration: 1.1,
          ease: "power3.inOut",
        }
      );

      tl.from(
        content?.children || [],
        {
          y: 25,
          autoAlpha: 0,
          duration: 0.65,
          stagger: 0.09,
          ease: "power3.out",
        },
        "-=0.55"
      );

      if (photo) {
        gsap.fromTo(
          photo,
          { yPercent: -3 },
          {
            yPercent: 3,
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top bottom",
              end: "bottom top",
              scrub: 1,
            },
          }
        );
      }
    });

    // Process section
    gsap.from(".process-heading > *", {
      y: 30,
      autoAlpha: 0,
      duration: 0.8,
      stagger: 0.15,
      scrollTrigger: {
        trigger: "[data-process]",
        start: "top 75%",
        once: true,
      },
    });

    gsap.from(".process-progress", {
      scaleX: 0,
      transformOrigin: "right center",
      ease: "none",
      scrollTrigger: {
        trigger: "[data-process-bar]",
        start: "top 85%",
        end: "center 55%",
        scrub: 1,
      },
    });

    gsap.fromTo(
      "[data-process-step]",
      { y: 30, autoAlpha: 0 },
      {
        y: 0,
        autoAlpha: 1,
        duration: 0.65,
        stagger: 0.12,
        ease: "power3.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: "[data-process]",
          start: "top 92%",
          toggleActions: "play none none reverse",
        },
      }
    );

    // CTA
    gsap.from("[data-cta] > *", {
      y: 35,
      autoAlpha: 0,
      duration: 0.8,
      stagger: 0.15,
      ease: "power3.out",
      scrollTrigger: {
        trigger: "[data-cta]",
        start: "top 80%",
        once: true,
      },
    });

    ScrollTrigger.refresh();
  }, root.value);
};

/* ==========================================
   LIFECYCLE
========================================== */

watch(loading, async (isLoading) => {
  if (isLoading) return;

  await nextTick();

  if (!reducedMotion()) {
    animatePage();
  }

  ScrollTrigger.refresh();
});

onMounted(async () => {
  gsap.registerPlugin(ScrollTrigger);

  createThreeScene();

  await fetchServices();
});

onUnmounted(() => {
  gsapContext?.revert();

  cleanupPointer?.();
  cleanupPointer = null;

  disposeThree();

  ScrollTrigger.getAll().forEach((trigger) => {
    if (root.value?.contains(trigger.trigger as Node)) {
      trigger.kill();
    }
  });
});
</script>

<style scoped>
/* ==========================================
   GLOBAL / BASE
========================================== */

.construction-page {
  --charcoal: #202a30;
  --charcoal-dark: #14232c;
  --steel: #53616a;
  --blue: #1686b7;
  --blue-light: #42b9ed;
  --border: #dce3e7;
}

.construction-page a,
.construction-page button {
  -webkit-tap-highlight-color: transparent;
}

.construction-page a:focus-visible,
.construction-page button:focus-visible {
  outline: 2px solid var(--blue-light);
  outline-offset: 4px;
}

/* ==========================================
   HERO
========================================== */

.hero-section {
  min-height: 700px;
  background: var(--charcoal-dark);
}

.hero-background {
  background:
    radial-gradient(
      ellipse at 75% 48%,
      rgba(22, 134, 183, 0.15),
      transparent 48%
    ),
    linear-gradient(115deg, #14232c 0%, #202a30 65%, #172832 100%);
}

.hero-grid {
  opacity: 0.25;
  background-image:
    linear-gradient(rgba(66, 185, 237, 0.09) 1px, transparent 1px),
    linear-gradient(90deg, rgba(66, 185, 237, 0.09) 1px, transparent 1px);
  background-size: 70px 70px;
  mask-image: linear-gradient(to left, black, transparent 85%);
}

.hero-glow {
  background:
    radial-gradient(circle at 75% 40%, rgba(66, 185, 237, 0.1), transparent 30%),
    linear-gradient(to bottom, transparent 75%, rgba(20, 35, 44, 0.7));
}

.three-scene {
  opacity: 0.75;
  mask-image: linear-gradient(to left, black 0%, black 50%, transparent 100%);
}

.three-scene canvas {
  display: block;
  width: 100%;
  height: 100%;
}

.hero-overlay {
  background: linear-gradient(
    90deg,
    rgba(20, 35, 44, 0.05) 0%,
    rgba(20, 35, 44, 0.12) 55%,
    rgba(20, 35, 44, 0.4) 100%
  );
}

.hero-heading-accent {
  color: var(--blue-light);
  text-shadow: 0 0 35px rgba(66, 185, 237, 0.15);
}

.hero-primary-button {
  color: #14232c;
  background: var(--blue-light);
  transition: all 0.3s ease;
}

.hero-primary-button:hover {
  color: #14232c;
  background: white;
  transform: translateY(-3px);
  box-shadow: 0 12px 35px rgba(66, 185, 237, 0.15);
}

.hero-coordinate {
  display: flex;
  justify-content: space-between;
  width: 100%;
  max-width: 490px;
  font-size: 9px;
  letter-spacing: 0.14em;
  color: rgba(255, 255, 255, 0.35);
}

.hero-blueprint {
  background-image:
    linear-gradient(rgba(66, 185, 237, 0.08) 1px, transparent 1px),
    linear-gradient(90deg, rgba(66, 185, 237, 0.08) 1px, transparent 1px);
  background-size: 30px 30px;
}

.hero-bottom-line {
  background: linear-gradient(
    90deg,
    transparent,
    #1686b7,
    #42b9ed,
    transparent
  );
}

/* ==========================================
   NAVIGATION
========================================== */

.services-nav {
  box-shadow: 0 5px 25px rgba(20, 35, 44, 0.035);
}

.service-nav-item {
  color: #65737c;
}

.service-nav-item:hover {
  color: var(--blue);
  border-bottom-color: var(--blue);
  background: #f4f9fb;
}

/* ==========================================
   INTRO / SERVICES
========================================== */

.section-kicker {
  display: flex;
  align-items: center;
  gap: 12px;
  color: var(--blue);
  font-size: 10px;
  font-weight: 800;
  letter-spacing: 0.18em;
}

.section-kicker > span {
  width: 32px;
  height: 2px;
  background: var(--blue-light);
}

.section-kicker-light {
  color: var(--blue-light);
}

.service-image {
  box-shadow: 0 25px 65px rgba(20, 35, 44, 0.12);
}

.service-image::after {
  position: absolute;
  inset: 0;
  border: 1px solid rgba(255, 255, 255, 0.12);
  content: "";
  pointer-events: none;
}

.service-feature {
  transition: padding-right 0.25s ease;
}

.service-feature:hover {
  padding-right: 8px;
}

.service-feature > span:first-child {
  transition:
    color 0.25s ease,
    background 0.25s ease;
}

.service-feature:hover > span:first-child {
  color: white;
  background: var(--blue);
}

/* ==========================================
   PROCESS
========================================== */

.process-section {
  background:
    radial-gradient(
      ellipse at 10% 80%,
      rgba(22, 134, 183, 0.12),
      transparent 40%
    ),
    #202a30;
}

.process-grid {
  opacity: 0.4;
  background-image:
    linear-gradient(rgba(66, 185, 237, 0.055) 1px, transparent 1px),
    linear-gradient(90deg, rgba(66, 185, 237, 0.055) 1px, transparent 1px);
  background-size: 60px 60px;
}

.process-card {
  min-height: 275px;
}

.process-progress {
  background: linear-gradient(90deg, #1686b7, #42b9ed);
}

/* ==========================================
   CTA
========================================== */

.cta-section {
  background:
    radial-gradient(
      ellipse at 85% 30%,
      rgba(22, 134, 183, 0.16),
      transparent 40%
    ),
    #14232c;
}

.cta-grid {
  opacity: 0.25;
  background-image:
    linear-gradient(rgba(66, 185, 237, 0.07) 1px, transparent 1px),
    linear-gradient(90deg, rgba(66, 185, 237, 0.07) 1px, transparent 1px);
  background-size: 55px 55px;
  mask-image: linear-gradient(to left, black, transparent 90%);
}

/* ==========================================
   RESPONSIVE
========================================== */

@media (max-width: 1023px) {
  .hero-section {
    min-height: auto;
  }

  .three-scene {
    opacity: 0.28;
    mask-image: linear-gradient(to left, black, transparent 100%);
  }

  .hero-overlay {
    background: rgba(20, 35, 44, 0.4);
  }
}

@media (max-width: 640px) {
  .hero-section .hero-content {
    padding-top: 10px;
  }

  .hero-section .hero-blueprint {
    display: none;
  }

  .service-layout {
    gap: 32px;
  }

  .service-image {
    aspect-ratio: 4 / 3;
  }

  .process-card {
    min-height: auto;
  }

  .section-watermark {
    font-size: 110px;
  }
}

/* ==========================================
   ACCESSIBILITY
========================================== */

@media (prefers-reduced-motion: reduce) {
  .construction-page *,
  .construction-page *::before,
  .construction-page *::after {
    scroll-behavior: auto !important;
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}
</style>
