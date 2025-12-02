import { defineAppConfig } from "nuxt/app";

export default defineAppConfig({
  ui: {
    colors: {
      primary: 'orange',
      secondary: 'purple',
      neutral: 'gray'
    },
    
    // Customização global de componentes
    button: {
      defaultVariants: {
        size: 'md',
        color: 'primary',
        variant: 'solid'
      },
      slots: {
        base: 'transition-all duration-300 hover:scale-105 active:scale-95'
      }
    },

    card: {
      slots: {
        root: 'transition-all duration-300 hover:shadow-xl hover:-translate-y-1'
      }
    },

    input: {
      defaultVariants: {
        size: 'md',
        variant: 'outline'
      }
    },

    container: {
      base: 'mx-auto',
      padding: 'px-4 sm:px-6 lg:px-8',
      constrained: 'max-w-7xl'
    },

    // Ícones globais
    icons: {
      close: 'i-lucide-x',
      check: 'i-lucide-check',
      chevronDown: 'i-lucide-chevron-down',
      chevronRight: 'i-lucide-chevron-right',
      loading: 'i-lucide-loader-2',
      search: 'i-lucide-search',
      arrowRight: 'i-lucide-arrow-right',
      arrowLeft: 'i-lucide-arrow-left',
      menu: 'i-lucide-menu',
      sun: 'i-lucide-sun',
      moon: 'i-lucide-moon',
      github: 'i-simple-icons-github',
      linkedin: 'i-simple-icons-linkedin',
      twitter: 'i-simple-icons-twitter',
      email: 'i-lucide-mail'
    }
  }
})
