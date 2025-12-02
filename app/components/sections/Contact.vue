<script setup lang="ts">
import { z } from 'zod'
import type { FormSubmitEvent } from '@nuxt/ui'
import { useI18nHelpers } from '../../composables/useI18nHelpers'
import { usePortfolioStore } from '../../stores/portfolio'
import { useAnimations } from '../../composables/useAnimations'
import { onMounted, reactive, ref } from 'vue'

const { t } = useI18nHelpers()
const { contactInfo, socialLinks } = usePortfolioStore()
const { scrollReveal } = useAnimations()
const toast = useToast()

const schema = z.object({
  name: z.string().min(3, t('contact.form.nameRequired')),
  email: z.string().email(t('contact.form.emailInvalid')),
  subject: z.string().min(5, t('contact.form.subjectRequired')),
  message: z.string().min(20, t('contact.form.messageRequired'))
})

type Schema = z.output<typeof schema>

const state = reactive({
  name: '',
  email: '',
  subject: '',
  message: ''
})

const isSubmitting = ref(false)

async function onSubmit(event: FormSubmitEvent<Schema>) {
  isSubmitting.value = true
  
  try {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    toast.add({
      title: t('contact.form.success'),
      icon: 'i-lucide-check-circle',
      color: 'success'
    })

    // Reset form
    state.name = ''
    state.email = ''
    state.subject = ''
    state.message = ''
  } catch (error) {
    console.error('Form submission error:', error)
    toast.add({
      title: t('contact.form.error'),
      icon: 'i-lucide-alert-circle',
      color: 'error'
    })
  } finally {
    isSubmitting.value = false
  }
}

onMounted(() => {
  scrollReveal('.contact-form', { delay: 0.2 })
  scrollReveal('.contact-info', { delay: 0.4 })
})
</script>

<template>
  <UPageSection
    id="contact"
    :title="t('contact.title')"
    :description="t('contact.subtitle')"
    class=" bg-linear-to-br from-orange-100/60 via-purple-50/30 to-purple-100/60 dark:from-orange-950/40 dark:via-neutral-900 dark:to-purple-950/40"
  >
    <UContainer>
      <div class="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
        <!-- Contact Form -->
        <UForm
          :schema="schema"
          :state="state"
          class="contact-form space-y-6 w-full"
          @submit="onSubmit"
        >
          <UFormField
            :label="t('contact.form.name')"
            name="name"
            class="w-full"
            required
          >
            <UInput
              v-model="state.name"
              :placeholder="t('contact.form.namePlaceholder')"
              icon="i-lucide-user"
              size="lg"
               class="w-full"
            />
          </UFormField>

          <UFormField
            :label="t('contact.form.email')"
            name="email"
            required
          >
            <UInput
              v-model="state.email"
              type="email"
              :placeholder="t('contact.form.emailPlaceholder')"
              icon="i-lucide-mail"
              size="lg"
               class="w-full"
            />
          </UFormField>

          <UFormField
            :label="t('contact.form.subject')"
            name="subject"
            required
          >
            <UInput
              v-model="state.subject"
              :placeholder="t('contact.form.subjectPlaceholder')"
              icon="i-lucide-message-square"
              size="lg"
              class="w-full"
            />
          </UFormField>

          <UFormField
            :label="t('contact.form.message')"
            name="message"
            required
          >
            <UTextarea
              v-model="state.message"
              :placeholder="t('contact.form.messagePlaceholder')"
              :rows="6"
               class="w-full"
              size="lg"
            />
          </UFormField>

          <UButton
            type="submit"
            size="xl"
            block
            :loading="isSubmitting"
            :label="isSubmitting ? t('contact.form.sending') : t('contact.form.submit')"
            icon="i-lucide-send"
          />
        </UForm>

        <!-- Contact Info -->
        <div class="contact-info space-y-8">
          <UPageCard variant="outline" class="space-y-6">
            <div class="flex items-start gap-4">
              <div class="p-3 rounded-lg bg-linear-to-br from-orange-500/10 to-purple-500/10">
                <UIcon name="i-lucide-mail" class="text-2xl text-primary" />
              </div>
              <div>
                <h3 class="font-semibold mb-1">{{ t('contact.info.email') }}</h3>
                <a 
                  :href="`mailto:${contactInfo.email}`"
                  class="text-muted hover:text-primary transition-colors"
                >
                  {{ contactInfo.email }}
                </a>
              </div>
            </div>

            <div v-if="contactInfo.phone" class="flex items-start gap-4">
              <div class="p-3 rounded-lg bg-linear-to-br from-orange-500/10 to-purple-500/10">
                <UIcon name="i-lucide-phone" class="text-2xl text-primary" />
              </div>
              <div>
                <h3 class="font-semibold mb-1">{{ t('contact.info.phone') }}</h3>
                <a 
                  :href="`tel:${contactInfo.phone}`"
                  class="text-muted hover:text-primary transition-colors"
                >
                  {{ contactInfo.phone }}
                </a>
              </div>
            </div>

            <div class="flex items-start gap-4">
              <div class="p-3 rounded-lg bg-linear-to-br from-purple-500/10 to-orange-500/10">
                <UIcon name="i-lucide-map-pin" class="text-2xl text-primary" />
              </div>
              <div>
                <h3 class="font-semibold mb-1">{{ t('contact.info.location') }}</h3>
                <p class="text-muted">{{ contactInfo.location }}</p>
              </div>
            </div>
          </UPageCard>

          <!-- Social Links -->
          <UPageCard variant="outline">
            <h3 class="font-semibold mb-4">{{ t('footer.social') }}</h3>
            <div class="flex flex-wrap gap-3">
              <UButton
                v-for="social in socialLinks"
                :key="social.name"
                :icon="social.icon"
                :to="social.url"
                target="_blank"
                color="neutral"
                variant="outline"
                size="lg"
              >
                {{ social.name }}
              </UButton>
            </div>
          </UPageCard>
        </div>
      </div>
    </UContainer>
  </UPageSection>
</template>
