<script setup lang="ts">
import { useI18nHelpers } from '../../composables/useI18nHelpers'
import { usePortfolioStore } from '../../stores/portfolio'

const { t } = useI18nHelpers()
const { socialLinks } = usePortfolioStore()

const currentYear = new Date().getFullYear()

const footerLinks = [
  { label: t('nav.home'), to: '#home' },
  { label: t('nav.about'), to: '#about' },
  { label: t('nav.skills'), to: '#skills' },
  { label: t('nav.projects'), to: '#projects' },
  { label: t('nav.contact'), to: '#contact' }
]
</script>

<template>
  <UFooter class="mt-20 border-t border-default">
    <template #left>
      <div class="flex flex-col gap-4">
        <span class="text-2xl font-bold text-gradient">Portfolio</span>
        <p class="text-sm text-muted max-w-xs">
          {{ t('footer.builtWith') }} ❤️ 
          <span class="text-primary">Vue</span>, 
          <span class="text-primary">Nuxt</span> & 
          <span class="text-primary">Nuxt UI</span>
        </p>
      </div>
    </template>

    <!-- Footer Navigation -->
    <div class="flex flex-col md:flex-row gap-6">
      <div>
        <h3 class="font-semibold mb-3">{{ t('nav.home') }}</h3>
        <UNavigationMenu 
          :items="footerLinks.map(link => ({
            ...link,
            ui: { link: 'text-sm text-muted hover:text-primary' }
          }))"
          orientation="vertical"
          variant="link"
        />
      </div>
    </div>

    <template #right>
      <div class="flex flex-col gap-4 items-end">
        <!-- Social Links -->
        <div class="flex gap-2">
          <UTooltip 
            v-for="social in socialLinks" 
            :key="social.name"
            :text="social.name"
          >
            <UButton
              :icon="social.icon"
              :to="social.url"
              target="_blank"
              color="neutral"
              variant="ghost"
              size="sm"
            />
          </UTooltip>
        </div>

        <!-- Copyright -->
        <p class="text-xs text-muted">
          © {{ currentYear }} {{ t('footer.rights') }}
        </p>
      </div>
    </template>
  </UFooter>
</template>

<style scoped>
.text-gradient {
  background: linear-gradient(135deg, #f97316 0%, #a855f7 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}
</style>
