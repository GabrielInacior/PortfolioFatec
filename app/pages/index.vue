<script setup lang="ts">
// Page meta
definePageMeta({
  layout: false
})

const scrollToTop = () => {
  if (import.meta.client) {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }
}
</script>

<template>
  <div class="min-h-screen">
    <!-- Header -->
    <LayoutHeader />

    <!-- Main Content -->
    <main>
      <!-- Hero Section -->
      <SectionsHero />

      <!-- About Section -->
      <SectionsAbout />

      <!-- Skills Section -->
      <SectionsSkills />

      <!-- Projects Section -->
      <SectionsProjects />

      <!-- Contact Section -->
      <SectionsContact />
    </main>

    <!-- Footer -->
    <LayoutFooter />

    <!-- Back to Top Button -->
    <ClientOnly>
      <UButton
        icon="i-lucide-arrow-up"
        size="lg"
        class="fixed bottom-8 right-8 z-40 shadow-lg"
        @click="scrollToTop"
      />
    </ClientOnly>
  </div>
</template>

<style>
/* Smooth transitions */
* {
  scroll-behavior: smooth;
}
</style>
