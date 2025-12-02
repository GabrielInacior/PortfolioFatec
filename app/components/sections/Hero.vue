<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { useAnimations } from '../../composables/useAnimations'
import { useI18nHelpers } from '../../composables/useI18nHelpers'

const { t } = useI18nHelpers()
const { heroTimeline } = useAnimations()

const links = ref([
  {
    label: t('hero.cta.primary'),
    to: '#projects',
    icon: 'i-lucide-briefcase',
    class: 'btn-gradient'
  },
  {
    label: t('hero.cta.secondary'),
    to: '#contact',
    color: 'neutral' as const,
    variant: 'subtle' as const,
    trailingIcon: 'i-lucide-arrow-right'
  }
])

onMounted(() => {
  heroTimeline()
})
</script>

<template>
  <UPageHero
    id="home"
    :title="t('hero.greeting')"
    :description="t('hero.subtitle')"
    :headline="t('hero.title')"
    orientation="horizontal"
    :links="links"
    class="bg-linear-to-br from-orange-50/60 via-purple-50/30 to-purple-100/60 dark:from-orange-950/30 dark:via-neutral-900 dark:to-purple-950/40"
    :ui="{ title: 'text-gradient', description: 'text-foreground' }"
  >
    <img
      src="/img/fotoInacio.jpg"
      alt="Gabriel Inácio"
      class="rounded-lg shadow-2xl ring ring-default w-[80%]"
    />
  </UPageHero>
</template>

<style scoped>
.text-gradient {
  background: linear-gradient(135deg, #f97316 0%, #a855f7 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}
</style>
