<template>
  <header dir="rtl" class="site-header sticky top-0 z-50 w-full font-['IBM_Plex_Sans_Arabic'] md:-top-10">
    <!-- Utility bar (scrolls away, the main bar stays) -->
    <div class="hidden bg-[#16232B] text-[#C3D3DC] md:block">
      <div class="mx-auto flex h-10 max-w-7xl items-center justify-between gap-4 px-6 text-xs lg:px-8">
        <div class="flex items-center gap-6">
          <a :href="telHref" class="flex items-center gap-2 transition-colors hover:text-[#7DD0F3]">
            <i class="pi pi-phone text-[#2AA9E3]" aria-hidden="true"></i>
            <span class="font-semibold" dir="ltr">{{ phone }}</span>
          </a>
          <a :href="`mailto:${email}`" class="flex items-center gap-2 transition-colors hover:text-[#7DD0F3]">
            <i class="pi pi-envelope text-[#2AA9E3]" aria-hidden="true"></i>
            <span>{{ email }}</span>
          </a>
          <span class="hidden items-center gap-2 lg:flex">
            <i class="pi pi-map-marker text-[#2AA9E3]" aria-hidden="true"></i>
            {{ place }}
          </span>
        </div>

        <a
          :href="website"
          target="_blank"
          rel="noopener noreferrer"
          class="flex items-center gap-2 hover:text-[#7DD0F3]"
        >
          <i class="pi pi-globe text-[#2AA9E3]" aria-hidden="true"></i>
          <span dir="ltr">www.mirajaltasheed.com</span>
        </a>
      </div>
    </div>

    <!-- Main bar -->
    <div
      class="relative border-b border-[#DDE5EA] bg-[#eeeeee] backdrop-blur-xl transition-shadow duration-300"
      :class="isScrolled ? 'shadow-[0_14px_34px_-20px_rgba(22,35,43,0.45)]' : ''"
    >
      <div class="mx-auto flex h-20 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        <!-- Brand -->
        <NuxtLink
          to="/"
          class="group flex shrink-0 items-center gap-3 rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2AA9E3]"
          aria-label="الصفحة الرئيسية"
        >
          <span class="relative flex h-14 w-14 items-center justify-center">
            <span class="absolute right-0 top-0 h-3 w-3 border-r-2 border-t-2 border-[#2AA9E3] transition-all duration-300 group-hover:h-5 group-hover:w-5"></span>
            <span class="absolute bottom-0 left-0 h-3 w-3 border-b-2 border-l-2 border-[#2AA9E3] transition-all duration-300 group-hover:h-5 group-hover:w-5"></span>
            <img src="@/assets/images/logo.gif" alt="شركة معراج التشييد للمقاولات العامة" class="h-12 w-12 object-cover" />
          </span>

          <span class="flex flex-col gap-1.5">
            <span class="font-['Reem_Kufi'] text-xl font-bold leading-none text-[#16232B] transition-colors group-hover:text-[#0B6590] sm:text-2xl">
              معراج التشييد
            </span>
            <span class="text-[11px] font-medium leading-none text-[#5B6B75]">للمقاولات العامة</span>
          </span>
        </NuxtLink>

        <!-- Desktop links -->
        <nav
          ref="navRef"
          class="relative hidden items-center gap-1 rounded-full bg-[#F3F6F8] p-1.5 lg:flex"
          aria-label="القائمة الرئيسية"
        >
          <!-- Sliding pill, positioned by GSAP -->
          <span
            ref="pillRef"
            class="pointer-events-none invisible absolute left-0 top-0 rounded-full bg-[#16232B] shadow-md"
            aria-hidden="true"
          ></span>

          <NuxtLink
            v-for="link in PUBLIC_NAV_LINKS"
            :key="link.to"
            :to="link.to"
            :data-to="link.to"
            class="relative z-10 whitespace-nowrap rounded-full px-3 py-2 text-[13px] font-semibold transition-colors duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#2AA9E3] xl:px-5 xl:text-sm"
            :class="[
              highlighted === link.to ? 'text-white' : 'text-[#44525B] hover:text-[#0B6590]',
              !pillReady && highlighted === link.to ? 'bg-[#16232B]' : '',
            ]"
            :aria-current="isCurrentRoute(link.to) ? 'page' : undefined"
          >
            {{ link.labelAr }}
          </NuxtLink>
        </nav>

        <!-- Actions -->
        <div class="flex shrink-0 items-center gap-2">
          <NuxtLink
            to="/contact"
            class="group hidden items-center gap-3 rounded-full bg-[#2AA9E3] py-1.5 pl-1.5 pr-5 text-[13px] font-bold text-[#16232B] transition-all duration-300 hover:bg-[#7DD0F3] hover:shadow-[0_10px_22px_-8px_rgba(42,169,227,0.7)] sm:inline-flex"
          >
            طلب عرض سعر
            <span class="flex h-8 w-8 items-center justify-center rounded-full bg-[#16232B] text-white">
              <i class="pi pi-arrow-left text-[11px] transition-transform duration-300 group-hover:-translate-x-0.5" aria-hidden="true"></i>
            </span>
          </NuxtLink>

          <button
            type="button"
            class="flex h-11 w-11 items-center justify-center rounded-full bg-[#16232B] text-white transition-colors hover:bg-[#0B6590] lg:hidden"
            :aria-expanded="isMobileMenuOpen"
            aria-controls="mobile-menu"
            :aria-label="isMobileMenuOpen ? 'إغلاق القائمة' : 'فتح القائمة'"
            @click="isMobileMenuOpen = !isMobileMenuOpen"
          >
            <i :class="['pi text-lg', isMobileMenuOpen ? 'pi-times' : 'pi-bars']" aria-hidden="true"></i>
          </button>
        </div>
      </div>

      <span class="absolute inset-x-0 -bottom-px h-0.5 bg-gradient-to-l from-[#0B6590] via-[#2AA9E3] to-transparent"></span>
    </div>

    <!-- Mobile menu -->
    <Transition :css="false" @enter="menuEnter" @leave="menuLeave">
      <div
        v-if="isMobileMenuOpen"
        id="mobile-menu"
        class="absolute inset-x-0 top-full max-h-[calc(100dvh-7.5rem)] overflow-y-auto bg-[#16232B] text-white shadow-2xl lg:hidden"
      >
        <div class="mx-auto max-w-7xl px-4 pb-6 pt-3 sm:px-6">
          <nav aria-label="قائمة الهاتف">
            <NuxtLink
              v-for="link in PUBLIC_NAV_LINKS"
              :key="link.to"
              :to="link.to"
              data-menu-link
              class="flex items-center justify-between border-b border-white/10 py-4 font-['Reem_Kufi'] text-lg font-bold transition-colors"
              :class="isCurrentRoute(link.to) ? 'text-[#2AA9E3]' : 'text-white hover:text-[#7DD0F3]'"
              :aria-current="isCurrentRoute(link.to) ? 'page' : undefined"
              @click="isMobileMenuOpen = false"
            >
              {{ link.labelAr }}
              <i class="pi pi-arrow-left text-xs" aria-hidden="true"></i>
            </NuxtLink>
          </nav>

          <NuxtLink
            to="/contact"
            class="mt-5 flex items-center justify-center gap-3 rounded-full bg-[#2AA9E3] py-3.5 text-sm font-bold text-[#16232B]"
            @click="isMobileMenuOpen = false"
          >
            طلب عرض سعر هندسي
            <i class="pi pi-send text-xs" aria-hidden="true"></i>
          </NuxtLink>

          <div class="mt-5 grid grid-cols-2 gap-2.5 text-xs">
            <a :href="telHref" class="flex flex-col items-center gap-2 rounded-xl bg-white/5 p-4">
              <i class="pi pi-phone text-base text-[#2AA9E3]" aria-hidden="true"></i>
              <span dir="ltr">{{ phone }}</span>
            </a>
            <a :href="`mailto:${email}`" class="flex min-w-0 flex-col items-center gap-2 rounded-xl bg-white/5 p-4">
              <i class="pi pi-envelope text-base text-[#2AA9E3]" aria-hidden="true"></i>
              <span class="max-w-full truncate">{{ email }}</span>
            </a>
          </div>

          <p class="mt-4 text-center text-[11px] leading-6 text-[#A9BDC8]">{{ place }}</p>
        </div>
      </div>
    </Transition>
  </header>
</template>

<script setup lang="ts">
import { ref, computed, watch, onMounted, onBeforeUnmount } from "vue";
import { useRoute } from "vue-router";
import { gsap } from "gsap";
import { PUBLIC_NAV_LINKS } from "~/config/navigation";
import { useApiMethods } from "~/composables/useApiMethods";
import { API_ENDPOINTS } from "~/config/endpoints";
import type { CompanyInfo } from "~/types";

const route = useRoute();
const isMobileMenuOpen = ref(false);
const isScrolled = ref(false);
const { getMethod } = useApiMethods();
const company = ref<CompanyInfo | null>(null);

const phone = computed(() => company.value?.phone || "0563997773");
const telHref = computed(() => `tel:${phone.value.replace(/[^\d+]/g, "")}`);
const email = computed(() => company.value?.email || "Info@mirajaltasheed.com");
const website = computed(() => company.value?.website || "https://www.mirajaltasheed.com");
const place = computed(
  () => `${company.value?.city || "الرياض"}، ${company.value?.country || "المملكة العربية السعودية"}`,
);

const isCurrentRoute = (path: string) => {
  const current = route.path.replace(/^\/(ar|en)(?=\/|$)/, "") || "/";
  if (path === "/") return current === "/";
  return current === path || current.startsWith(`${path}/`);
};

/* ---------- GSAP: sliding pill between links ---------- */

const navRef = ref<HTMLElement | null>(null);
const pillRef = ref<HTMLElement | null>(null);
const pillReady = ref(false);

// the pill moves only when the route changes
const highlighted = computed(
  () => PUBLIC_NAV_LINKS.find((l) => isCurrentRoute(l.to))?.to ?? null,
);

const reducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const movePill = (animate = true) => {
  const nav = navRef.value;
  const pill = pillRef.value;
  if (!nav || !pill) return;

  const link = highlighted.value
    ? nav.querySelector<HTMLElement>(`[data-to="${highlighted.value}"]`)
    : null;

  if (!link || !link.offsetWidth) {
    gsap.to(pill, { autoAlpha: 0, duration: 0.2, overwrite: true });
    return;
  }

  const wasHidden = gsap.getProperty(pill, "opacity") === 0;
  gsap.to(pill, {
    x: link.offsetLeft,
    y: link.offsetTop,
    width: link.offsetWidth,
    height: link.offsetHeight,
    duration: animate && !wasHidden && !reducedMotion() ? 0.45 : 0,
    ease: "power3.out",
    overwrite: true,
  });
  gsap.to(pill, { autoAlpha: 1, duration: 0.2 });
  pillReady.value = true;
};

watch(highlighted, () => movePill(), { flush: "post" });

/* ---------- GSAP: mobile menu ---------- */

const menuEnter = (el: Element, done: () => void) => {
  if (reducedMotion()) return done();
  gsap
    .timeline({ onComplete: done })
    .fromTo(el, { y: -12, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.3, ease: "power2.out" })
    .from(el.querySelectorAll("[data-menu-link]"), { x: 32, autoAlpha: 0, duration: 0.35, stagger: 0.06 }, 0.08);
};

const menuLeave = (el: Element, done: () => void) => {
  gsap.to(el, { y: -12, autoAlpha: 0, duration: reducedMotion() ? 0 : 0.2, ease: "power2.in", onComplete: done });
};

// إغلاق القائمة عند تغيير الصفحة أو الضغط على Escape
watch(() => route.path, () => (isMobileMenuOpen.value = false));

const onScroll = () => (isScrolled.value = window.scrollY > 8);
const onKeydown = (e: KeyboardEvent) => {
  if (e.key === "Escape") isMobileMenuOpen.value = false;
};

let observer: ResizeObserver | undefined;

onBeforeUnmount(() => {
  window.removeEventListener("scroll", onScroll);
  window.removeEventListener("keydown", onKeydown);
  observer?.disconnect();
  if (pillRef.value) gsap.killTweensOf(pillRef.value);
});

onMounted(async () => {
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("keydown", onKeydown);

  // re-measure when the nav changes size (breakpoints, web font loading)
  observer = new ResizeObserver(() => movePill(false));
  if (navRef.value) observer.observe(navRef.value);

  try {
    const res = await getMethod(API_ENDPOINTS.PUBLIC.COMPANY_INFO);
    if (res?.data) company.value = res.data;
  } catch (error) {
    console.error("Failed to load company information:", error);
  }
});
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Arabic:wght@400;500;600;700&family=Reem+Kufi:wght@600;700&display=swap');

.site-header {
  -webkit-font-smoothing: antialiased;
}

@media (prefers-reduced-motion: reduce) {
  .site-header *,
  .site-header *::before,
  .site-header *::after {
    transition-duration: 0.01ms !important;
    animation-duration: 0.01ms !important;
  }
}
</style>