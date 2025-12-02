import { navigateTo } from "nuxt/app"
import { computed } from "vue"
import { useI18n } from "vue-i18n"

export const useI18nHelpers = () => {
  const { t, locale } = useI18n()
  const localePath = useLocalePath()
  const switchLocalePath = useSwitchLocalePath()

  /**
   * Get translated navigation items
   */
  const getNavItems = () => {
    return [
      { label: t('nav.home'), to: localePath('/') },
      { label: t('nav.about'), to: '#about' },
      { label: t('nav.skills'), to: '#skills' },
      { label: t('nav.projects'), to: '#projects' },
      { label: t('nav.contact'), to: '#contact' }
    ]
  }

  /**
   * Get available locales with labels
   */
  const availableLocales = computed(() => [
    { code: 'pt-BR', name: 'Português', flag: '🇧🇷' },
    { code: 'en', name: 'English', flag: '🇺🇸' },
    { code: 'es', name: 'Español', flag: '🇪🇸' }
  ])

  /**
   * Change locale
   */
  const changeLocale = async (newLocale: string) => {
    locale.value = newLocale
    await navigateTo(switchLocalePath(newLocale))
  }

  /**
   * Get current locale info
   */
  const currentLocaleInfo = computed(() => {
    return availableLocales.value.find((l: any) => l.code === locale.value)
  })

  /**
   * Format date according to current locale
   */
  const formatDate = (date: Date | string, options?: Intl.DateTimeFormatOptions) => {
    const d = typeof date === 'string' ? new Date(date) : date
    return new Intl.DateTimeFormat(locale.value, options).format(d)
  }

  /**
   * Format number according to current locale
   */
  const formatNumber = (number: number, options?: Intl.NumberFormatOptions) => {
    return new Intl.NumberFormat(locale.value, options).format(number)
  }

  return {
    t,
    locale,
    localePath,
    getNavItems,
    availableLocales,
    changeLocale,
    currentLocaleInfo,
    formatDate,
    formatNumber
  }
}
