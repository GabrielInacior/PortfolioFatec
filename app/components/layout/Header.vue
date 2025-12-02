<script setup lang="ts">
import { computed, ref, onMounted, onUnmounted } from 'vue'
import { useI18nHelpers } from '../../composables/useI18nHelpers'
import * as locales from '@nuxt/ui/locale'

const { getNavItems } = useI18nHelpers()
const { locale, setLocale } = useI18n()

const activeSection = ref('home')

const navItems = computed(() => {
  const items = getNavItems()
  return items.map(item => ({
    ...item,
    active: item.to === '/' ? activeSection.value === 'home' : item.to === `#${activeSection.value}`
  }))
})

const handleNavClick = (to: string) => {
  if (to.startsWith('#')) {
    const element = document.querySelector(to)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }
}

// Detectar seção ativa baseado no scroll
const updateActiveSection = () => {
  const sections = ['home', 'about', 'skills', 'projects', 'contact']
  const scrollPosition = window.scrollY + 100

  for (const section of sections) {
    const element = document.getElementById(section)
    if (element) {
      const offsetTop = element.offsetTop
      const offsetBottom = offsetTop + element.offsetHeight

      if (scrollPosition >= offsetTop && scrollPosition < offsetBottom) {
        activeSection.value = section
        break
      }
    }
  }
}

onMounted(() => {
  window.addEventListener('scroll', updateActiveSection)
  updateActiveSection()
})

onUnmounted(() => {
  window.removeEventListener('scroll', updateActiveSection)
})

// Filtrar apenas os locales disponíveis no projeto
const availableLocales = computed(() => {
  const projectLocales = ['pt-BR', 'en', 'es']
  return Object.values(locales).filter((l: any) => 
    projectLocales.includes(l.code) || 
    projectLocales.some(code => code.toLowerCase() === l.code.toLowerCase())
  )
})
</script>

<template>
  <UHeader 
    class="sticky top-0 z-50 backdrop-blur-md bg-linear-to-r from-orange-50/90 via-white/85 to-purple-50/90 dark:from-orange-950/40 dark:via-neutral-900/90 dark:to-purple-950/40 border-b border-default"
  >
    <template #title>
      <span class="text-2xl font-bold text-gradient">Portfolio</span>
    </template>

    <!-- Desktop Navigation Menu -->
    <UNavigationMenu 
      :items="navItems"
      @select="handleNavClick"
    />

    <template #right>
      <!-- Language Selector -->
      <ULocaleSelect
        :model-value="locale"
        :locales="availableLocales"
        @update:model-value="(value: string) => setLocale(value as 'pt-BR' | 'en' | 'es')"
        size="sm"
        color="neutral"
        variant="ghost"
        class="w-32"
      />

      <!-- Theme Toggle -->
      <UColorModeButton />
    </template>

    <!-- Mobile Navigation Menu -->
    <template #body>
      <UNavigationMenu 
        :items="navItems"
        orientation="vertical"
        class="-mx-2.5"
        @select="handleNavClick"
      />
    </template>
  </UHeader>
</template>

<style scoped>
.text-gradient {
  background: linear-gradient(135deg, #f97316 0%, #a855f7 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

/* Remover todos os backgrounds e bordas do item ativo */
:deep([data-active="true"]),
:deep(.active),
:deep([aria-current="page"]) {
  background: transparent !important;
  background-color: transparent !important;
  border: none !important;
  outline: none !important;
  box-shadow: none !important;
  position: relative;
}

/* Adicionar apenas borda inferior com gradiente */
:deep([data-active="true"])::after,
:deep(.active)::after,
:deep([aria-current="page"])::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  height: 2px;
  background: linear-gradient(135deg, #f97316 0%, #a855f7 100%);
}
</style>
