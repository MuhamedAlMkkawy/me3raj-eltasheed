
<template>
  <NuxtLayout>
    <NuxtPage />

    <Toast />
    <ConfirmDialog />
    <ThreePageTransition />

    <!-- <FeaturesLoading v-if="loading" /> -->
  </NuxtLayout>
</template>

<script setup lang="ts">
import Toast from "primevue/toast";
import ConfirmDialog from "primevue/confirmdialog";

const { locale } = useI18n();

const globalStore = useGlobalStore();
const loading = computed(() => globalStore.loading);

useHead({
  htmlAttrs: {
    lang: () => locale.value,
    dir: () => locale.value === "ar" ? "rtl" : "ltr",
  },
});
</script>

<style>
/* Page transition: quick exit, soft entrance */
.page-enter-active {
  transition:
    opacity 0.45s ease-out,
    transform 0.6s cubic-bezier(0.16, 1, 0.3, 1);
}

.page-leave-active {
  transition:
    opacity 0.18s ease-in,
    transform 0.18s ease-in;
}

.page-enter-from {
  opacity: 0;
  transform: translateX(20px);
}

.page-leave-to {
  opacity: 0;
  transform: translateX(-4px);
}

@media (prefers-reduced-motion: reduce) {
  .page-enter-active,
  .page-leave-active {
    transition: none;
  }
}
</style>  
