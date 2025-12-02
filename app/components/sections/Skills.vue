<script setup lang="ts">
import { onMounted } from 'vue'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { usePortfolioStore } from '../../stores/portfolio'
import { useI18nHelpers } from '../../composables/useI18nHelpers'

const { t } = useI18nHelpers()
const { skills, skillsByCategory } = usePortfolioStore()

if (import.meta.client) {
  gsap.registerPlugin(ScrollTrigger)
}

onMounted(() => {
  // Animação elaborada para os cards de skills
  if (import.meta.client) {
    const cards = document.querySelectorAll('.skill-card')
    
    gsap.from(cards, {
      scrollTrigger: {
        trigger: '#skills',
        start: 'top 70%',
        toggleActions: 'play none none reverse'
      },
      opacity: 0,
      y: 60,
      scale: 0.9,
      rotateY: 15,
      duration: 0.6,
      stagger: {
        amount: 0.8,
        from: 'start',
        ease: 'power2.out'
      },
      ease: 'back.out(1.2)',
      clearProps: 'all'
    })
  }
})
</script>

<template>
  <UPageSection
    id="skills"
    :title="t('skills.title')"
    :description="t('skills.subtitle')"
    class=" bg-linear-to-br from-orange-100/60 via-purple-50/30 to-purple-100/60 dark:from-orange-950/40 dark:via-neutral-900 dark:to-purple-950/40"
  >
    <UContainer>
      <div class="space-y-12">
        <div
          v-for="(categorySkills, category) in skillsByCategory"
          :key="category"
          class="space-y-6"
        >
          <h3 class="text-2xl font-bold text-foreground">
            {{ t(`skills.categories.${category}`) }}
          </h3>

          <UPageGrid class="grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            <UPageCard
              v-for="skill in categorySkills"
              :key="skill.name"
              class="skill-card text-center hover:shadow-lg transition-all duration-300"
              variant="outline"
            >
              <div class="space-y-4">
                <UIcon 
                  :name="skill.icon" 
                  class="text-5xl mx-auto text-primary"
                />
                <div>
                  <p class="font-semibold text-foreground">{{ skill.name }}</p>
                  <div class="mt-2">
                    <div class="h-2 bg-neutral-200 dark:bg-neutral-800 rounded-full overflow-hidden">
                      <div 
                        class="h-full bg-gradient-orange-purple transition-all duration-1000"
                        :style="{ width: `${skill.level}%` }"
                      />
                    </div>
                    <p class="text-xs text-muted-foreground mt-1">{{ skill.level }}%</p>
                  </div>
                </div>
              </div>
            </UPageCard>
          </UPageGrid>
        </div>
      </div>
    </UContainer>
  </UPageSection>
</template>
