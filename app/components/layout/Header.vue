<template>
  <header dir="rtl" class="site-header sticky top-0 z-50 w-full font-body md:-top-10">
    <!-- Utility bar (scrolls away, the main bar stays) -->
    <div class="hidden border-b border-white/5 bg-[#16232B] md:block">
      <div class="mx-auto flex h-11 max-w-7xl items-center justify-between text-xs lg:px-4">
        <!-- Phone: the primary contact, so it gets the strongest treatment -->
        <a
          :href="telHref"
          class="group flex h-full items-center gap-2.5 px-6 text-white focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#2AA9E3]"
        >
          <span
            class="flex h-6 w-6 items-center justify-center rounded-sm bg-[#2AA9E3] text-[#16232B] transition-colors duration-200 group-hover:bg-[#7DD0F3]"
          >
            <i class="pi pi-phone text-[11px]" aria-hidden="true"></i>
          </span>
          <span class="relative py-1 text-[13px] font-bold tracking-wide tabular-nums" dir="ltr">
            {{ phone }}
            <span class="util-line" aria-hidden="true"></span>
          </span>
        </a>

        <span class="h-4 w-px bg-white/15" aria-hidden="true"></span>

        <!-- Email: secondary action -->
        <a
          :href="`mailto:${email}`"
          class="group flex h-full items-center gap-2.5 px-6 text-[#B7C4CC] transition-colors duration-200 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#2AA9E3]"
        >
          <span
            class="flex h-6 w-6 items-center justify-center rounded-sm border border-white/15 text-[#2AA9E3] transition-colors duration-200 group-hover:border-[#2AA9E3] group-hover:bg-[#2AA9E3] group-hover:text-[#16232B]"
          >
            <i class="pi pi-envelope text-[11px]" aria-hidden="true"></i>
          </span>
          <span class="relative py-1" dir="ltr">
            {{ email }}
            <span class="util-line" aria-hidden="true"></span>
          </span>
        </a>

        <!-- <span class="hidden h-4 w-px bg-white/15 lg:block" aria-hidden="true"></span> -->

        <!-- Location: information only, so it stays quiet -->
        <span class="hidden h-full cursor-default items-center gap-2 px-6 text-[#93A4AE] lg:flex mr-auto">
          <i class="pi pi-map-marker text-[13px] text-[#2AA9E3]" aria-hidden="true"></i>
          {{ place }}
        </span>
      </div>
    </div>

    <!-- Main bar -->
    <div
      class="relative border-b border-[#D9DFE3] bg-white transition-shadow duration-300"
      :class="isScrolled ? 'shadow-[0_10px_30px_-18px_rgba(16,26,32,0.5)]' : ''"
    >
      <div class="mx-auto flex h-20 max-w-7xl items-stretch justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <!-- Brand -->
        <NuxtLink
          to="/"
          class="group flex shrink-0 items-center gap-3.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0B6590]"
          aria-label="الصفحة الرئيسية"
        >
          <img
            src="@/assets/images/logo.gif"
            alt="شركة معراج التشييد للمقاولات العامة"
            class="h-12 w-12 border border-[#D9DFE3] bg-white object-cover p-0.5"
          />
          <span class="flex flex-col gap-1.5 border-s-[3px] border-[#2AA9E3] ps-3.5">
            <span class="font-heading text-xl font-extrabold leading-none text-[#16232B] sm:text-2xl">
              معراج التشييد
            </span>
            <span class="text-[11px] font-medium leading-none text-[#5E6D76]">للمقاولات العامة</span>
          </span>
        </NuxtLink>

        <!-- Desktop links -->
        <nav
          ref="navRef"
          class="relative hidden items-stretch gap-1 lg:flex"
          aria-label="القائمة الرئيسية"
        >
          <NuxtLink
            v-for="link in PUBLIC_NAV_LINKS"
            :key="link.to"
            :to="link.to"
            :data-to="link.to"
            class="nav-link relative flex items-center whitespace-nowrap px-3 text-[13px] font-semibold transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#0B6590] xl:px-5 xl:text-sm"
            :class="[
              highlighted === link.to ? 'is-active text-[#16232B]' : 'text-[#44525B] hover:text-[#0B6590]',
              !pillReady && highlighted === link.to ? 'border-b-[3px] border-[#2AA9E3]' : '',
            ]"
            :aria-current="isCurrentRoute(link.to) ? 'page' : undefined"
          >
            {{ link.labelAr }}
          </NuxtLink>

          <!-- Sliding marker, positioned by GSAP -->
          <span
            ref="pillRef"
            class="pointer-events-none invisible absolute left-0 top-0 h-[3px] bg-[#2AA9E3]"
            aria-hidden="true"
          ></span>
        </nav>

        <!-- Actions -->
        <div class="flex shrink-0 items-center gap-2">
          <NuxtLink
            to="/contact"
            class="group hidden items-center gap-3 rounded-sm bg-[#2AA9E3] py-2.5 pe-2.5 ps-5 text-[13px] font-extrabold text-[#16232B] transition-colors duration-200 hover:bg-[#16232B] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B6590] sm:inline-flex"
          >
            طلب عرض سعر
            <span
              class="flex h-7 w-7 items-center justify-center rounded-sm bg-[#16232B] text-white transition-colors duration-200 group-hover:bg-[#2AA9E3] group-hover:text-[#16232B]"
            >
              <i class="pi pi-arrow-left text-[11px]" aria-hidden="true"></i>
            </span>
          </NuxtLink>

          <button
            type="button"
            class="flex h-11 w-11 items-center justify-center rounded-sm border border-[#D9DFE3] text-[#16232B] transition-colors hover:border-[#16232B] hover:bg-[#16232B] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B6590] lg:hidden"
            :aria-expanded="isMobileMenuOpen"
            aria-controls="mobile-menu"
            :aria-label="isMobileMenuOpen ? 'إغلاق القائمة' : 'فتح القائمة'"
            @click="isMobileMenuOpen = !isMobileMenuOpen"
          >
            <i :class="['pi text-lg', isMobileMenuOpen ? 'pi-times' : 'pi-bars']" aria-hidden="true"></i>
          </button>
        </div>
      </div>
    </div>

    <!-- Mobile menu -->
    <Transition :css="false" @enter="menuEnter" @leave="menuLeave">
      <div
        v-if="isMobileMenuOpen"
        id="mobile-menu"
        class="absolute inset-x-0 top-full max-h-[calc(100dvh-5rem)] overflow-y-auto bg-[#16232B] text-white shadow-2xl lg:hidden"
      >
        <div class="mx-auto max-w-7xl px-4 pb-6 pt-2 sm:px-6">
          <nav aria-label="قائمة الهاتف">
            <NuxtLink
              v-for="link in PUBLIC_NAV_LINKS"
              :key="link.to"
              :to="link.to"
              data-menu-link
              class="group flex items-center justify-between border-b border-white/10 py-4 pe-1 font-heading text-lg font-bold transition-[color,padding] duration-300 hover:ps-3"
              :class="
                isCurrentRoute(link.to)
                  ? 'border-s-[3px] border-s-[#2AA9E3] ps-4 text-[#2AA9E3]'
                  : 'text-white hover:text-[#7DD0F3]'
              "
              :aria-current="isCurrentRoute(link.to) ? 'page' : undefined"
              @click="isMobileMenuOpen = false"
            >
              {{ link.labelAr }}
              <i class="pi pi-angle-left text-sm opacity-60 transition-transform duration-300 group-hover:-translate-x-1.5 group-hover:opacity-100" aria-hidden="true"></i>
            </NuxtLink>
          </nav>

          <NuxtLink
            to="/contact"
            class="mt-5 flex items-center justify-center gap-3 rounded-sm bg-[#2AA9E3] py-3.5 text-sm font-extrabold text-[#16232B]"
            @click="isMobileMenuOpen = false"
          >
            طلب عرض سعر هندسي
            <i class="pi pi-send text-xs" aria-hidden="true"></i>
          </NuxtLink>

          <div class="mt-4 grid grid-cols-2 gap-px overflow-hidden rounded-sm bg-white/10 text-xs">
            <a :href="telHref" class="flex flex-col items-center gap-2 bg-[#1C2E38] p-4">
              <i class="pi pi-phone text-base text-[#2AA9E3]" aria-hidden="true"></i>
              <span dir="ltr" class="tabular-nums">{{ phone }}</span>
            </a>
            <a :href="`mailto:${email}`" class="flex min-w-0 flex-col items-center gap-2 bg-[#1C2E38] p-4">
              <i class="pi pi-envelope text-base text-[#2AA9E3]" aria-hidden="true"></i>
              <span class="max-w-full truncate">{{ email }}</span>
            </a>
          </div>

          <p class="mt-4 text-center text-[11px] leading-6 text-[#93A4AE]">{{ place }}</p>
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

/* ---------- GSAP: sliding marker under the active link ---------- */

const navRef = ref<HTMLElement | null>(null);
const pillRef = ref<HTMLElement | null>(null);
const pillReady = ref(false);

// the marker moves only when the route changes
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
    y: link.offsetTop + link.offsetHeight - 3, // sits on the bar's bottom edge
    width: link.offsetWidth,
    duration: animate && !wasHidden && !reducedMotion() ? 0.5 : 0,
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
.site-header {
  -webkit-font-smoothing: antialiased;
}

/* Utility bar: underline draws in from the start side on hover */
.util-line {
  position: absolute;
  inset-inline: 0;
  bottom: 0;
  height: 1px;
  background: #2aa9e3;
  transform: scaleX(0);
  transform-origin: right;
  transition: transform 0.35s cubic-bezier(0.16, 1, 0.3, 1);
}

a:hover > .relative > .util-line,
a:focus-visible > .relative > .util-line {
  transform: scaleX(1);
}

/* Main nav: a thin underline draws in on hover; the active page uses the GSAP marker */
.nav-link::after {
  content: "";
  position: absolute;
  inset-inline: 0.75rem;
  bottom: 0;
  height: 2px;
  background: #2aa9e3;
  opacity: 0.55;
  transform: scaleX(0);
  transform-origin: right;
  transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1);
}

@media (min-width: 1280px) {
  .nav-link::after {
    inset-inline: 1.25rem;
  }
}

.nav-link:hover::after,
.nav-link:focus-visible::after {
  transform: scaleX(1);
}

.nav-link.is-active::after {
  display: none;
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