<script setup lang="ts">
import { onMounted } from 'vue'
import { useAnimations } from '../../composables/useAnimations'
import { useI18nHelpers } from '../../composables/useI18nHelpers'

const { t } = useI18nHelpers()
const { scrollReveal } = useAnimations()

const stats = [
  { value: '5+', label: t('about.stats.experience') },
  { value: '50+', label: t('about.stats.projects') },
  { value: '30+', label: t('about.stats.clients') }
]

onMounted(() => {
  scrollReveal('.about-content', { delay: 0.2 })
  scrollReveal('.about-stats', { delay: 0.4 })
})
</script>

<template>
  <UPageSection
    id="about"
    :title="t('about.title')"
    class="bg-linear-to-bl from-purple-100/60 via-orange-50/30 to-orange-100/60 dark:from-purple-950/40 dark:via-neutral-900 dark:to-orange-950/40"
  >
    <UContainer>
      <div class="grid md:grid-cols-2 gap-12 items-center">
        <!-- Content -->
        <div class="about-content space-y-6">
          <p class="text-lg text-muted-foreground leading-relaxed">
            {{ t('about.description') }}
          </p>

          <div class="flex flex-wrap gap-3">
            <UBadge 
              v-for="tag in ['Vue.js', 'Nuxt', 'TypeScript', 'Tailwind CSS']"
              :key="tag"
              color="primary"
              variant="soft"
              size="lg"
            >
              {{ tag }}
            </UBadge>
          </div>
        </div>

        <!-- Stats -->
        <div class="about-stats">
          <UPageGrid class="grid-cols-1 sm:grid-cols-3 gap-6">
            <UPageCard
              v-for="stat in stats"
              :key="stat.label"
              variant="subtle"
              class="text-center"
            >
              <div class="space-y-2">
                <p class="text-4xl font-bold text-gradient">
                  {{ stat.value }}
                </p>
                <p class="text-sm text-muted-foreground">
                  {{ stat.label }}
                </p>
              </div>
            </UPageCard>
          </UPageGrid>
        </div>
      </div>
    </UContainer>
  </UPageSection>
</template>

<style scoped>
.text-gradient {
  background: linear-gradient(135deg, #f97316 0%, #a855f7 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}
</style>
