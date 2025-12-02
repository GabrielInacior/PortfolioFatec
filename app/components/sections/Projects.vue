<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { useAnimations } from '../../composables/useAnimations'
import { useI18nHelpers } from '../../composables/useI18nHelpers'
import { useGitHub, type GitHubRepo } from '../../composables/useGitHub'

const { t } = useI18nHelpers()
const { scrollReveal } = useAnimations()
const { getFeaturedRepositories, getLanguageColor, formatRepoDate } = useGitHub()

const repos = ref<GitHubRepo[]>([])
const loading = ref(true)

onMounted(async () => {
  loading.value = true
  repos.value = await getFeaturedRepositories('GabrielInacior', 6)
  loading.value = false
  
  // Animar cards após carregamento
  if (import.meta.client) {
    setTimeout(() => {
      const cards = document.querySelectorAll('.project-card')
      for (let i = 0; i < cards.length; i++) {
        scrollReveal(cards[i] as Element, { delay: i * 0.1 })
      }
    }, 100)
  }
})
</script>

<template>
  <UPageSection
    id="projects"
    :title="t('projects.title')"
    :description="t('projects.subtitle')"
    class="bg-linear-to-bl from-purple-100/60 via-orange-50/30 to-orange-100/60 dark:from-purple-950/40 dark:via-neutral-900 dark:to-orange-950/40"
  >
    <UContainer>
      <!-- Loading State -->
      <div v-if="loading" class="flex justify-center items-center min-h-[400px]">
        <UIcon name="i-lucide-loader-2" class="text-4xl animate-spin text-primary" />
      </div>

      <!-- Repositories Grid -->
      <UPageGrid v-else class="grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
        <UPageCard
          v-for="repo in repos"
          :key="repo.id"
          class="project-card"
          variant="outline"
          orientation="vertical"
        >
          <!-- Repository Content -->
          <div class="space-y-4 h-full flex flex-col">
            <div class="flex-grow">
              <h3 class="text-xl font-bold mb-2 text-foreground">{{ repo.name }}</h3>
              <p class="text-muted-foreground text-sm line-clamp-3">
                {{ repo.description || t('projects.noDescription') }}
              </p>
            </div>

            <!-- Stats -->
            <div class="flex items-center gap-4 text-sm text-muted-foreground">
              <div class="flex items-center gap-1">
                <UIcon name="i-lucide-star" class="text-yellow-500" />
                <span class="text-foreground">{{ repo.stargazers_count }}</span>
              </div>
              <div class="flex items-center gap-1">
                <UIcon name="i-lucide-git-fork" class="text-blue-500" />
                <span class="text-foreground">{{ repo.forks_count }}</span>
              </div>
              <div v-if="repo.language" class="flex items-center gap-1">
                <span 
                  class="w-3 h-3 rounded-full" 
                  :style="{ backgroundColor: getLanguageColor(repo.language) }"
                />
                <span class="text-foreground">{{ repo.language }}</span>
              </div>
            </div>

            <!-- Technologies/Topics -->
            <div v-if="repo.topics.length" class="flex flex-wrap gap-2">
              <UBadge
                v-for="topic in repo.topics.slice(0, 3)"
                :key="topic"
                color="primary"
                variant="soft"
                size="sm"
              >
                {{ topic }}
              </UBadge>
            </div>

            <!-- Actions -->
            <div class="flex gap-2 pt-2">
              <UButton
                :to="repo.html_url"
                target="_blank"
                icon="i-lucide-github"
                size="sm"
                variant="outline"
                :label="t('projects.viewCode')"
                class="flex-1"
              />
              <UButton
                v-if="repo.homepage"
                :to="repo.homepage"
                target="_blank"
                icon="i-lucide-external-link"
                size="sm"
                :label="t('projects.viewDemo')"
                class="flex-1"
              />
            </div>
          </div>
        </UPageCard>
      </UPageGrid>
    </UContainer>
  </UPageSection>
</template>
