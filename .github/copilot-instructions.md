# Copilot Instructions - Portfolio Nuxt UI

## Contexto do Projeto

Este é um portfolio profissional desenvolvido com:
- **Framework**: Nuxt 3 com TypeScript
- **UI Library**: Nuxt UI v4 (baseado em Reka UI + Tailwind CSS v4)
- **Internacionalização**: @nuxtjs/i18n (pt-BR, en, es)
- **State Management**: Pinia
- **Animações**: GSAP com @hypernym/nuxt-gsap
- **Ícones**: @nuxt/icon (200k+ ícones via Iconify)
- **Fontes**: @nuxt/fonts
- **Imagens**: @nuxt/image

## MCP Server do Nuxt UI

Este projeto está configurado com o MCP (Model Context Protocol) do Nuxt UI para acesso direto à documentação completa dos componentes.

### Como usar o MCP no desenvolvimento

1. **Recursos Disponíveis** (use `@` no chat):
   - `@resource://nuxt-ui/components` - Lista todos os componentes
   - `@resource://nuxt-ui/composables` - Lista composables disponíveis
   - `@resource://nuxt-ui/documentation-pages` - Documentação completa

2. **Ferramentas Úteis** (comandos diretos):
   - `list_components` - Lista componentes com categorias
   - `get_component <nome>` - Documentação detalhada do componente
   - `search_components_by_category <categoria>` - Busca por categoria
   - `list_examples` - Exemplos de código

3. **Prompts Guiados** (use `/` no chat):
   - `/find_component_for_usecase` - Encontrar componente ideal
   - `/implement_component_with_props` - Implementar com props corretas
   - `/setup_project_with_template` - Setup de templates

### Documentação LLMs

A documentação completa do Nuxt UI está disponível em:
- **Resumida**: https://ui.nuxt.com/llms.txt (~5K tokens)
- **Completa**: https://ui.nuxt.com/llms-full.txt (~1M+ tokens)

Use estas URLs quando precisar de contexto sobre componentes, APIs ou padrões.

## Estrutura do Projeto

```
├── .github/
│   └── copilot-instructions.md
├── .vscode/
│   └── mcp.json                 # Configuração MCP
├── assets/
│   └── css/
│       └── main.css            # Estilos globais + Tailwind
├── components/
│   ├── sections/               # Seções do portfolio
│   │   ├── Hero.vue
│   │   ├── About.vue
│   │   ├── Skills.vue
│   │   ├── Projects.vue
│   │   └── Contact.vue
│   ├── ui/                     # Componentes reutilizáveis
│   └── layout/
│       ├── Header.vue
│       └── Footer.vue
├── composables/
│   ├── useAnimations.ts        # Composables GSAP
│   └── useI18nHelpers.ts       # Helpers i18n
├── locales/
│   ├── pt-BR.json
│   ├── en.json
│   └── es.json
├── pages/
│   └── index.vue               # Página principal
├── stores/
│   ├── theme.ts                # Store de temas
│   └── portfolio.ts            # Dados do portfolio
├── app.config.ts               # Config Nuxt UI
├── nuxt.config.ts
└── tailwind.config.ts
```

## Padrões de Código

### 1. Componentes Nuxt UI

Sempre use os componentes do Nuxt UI com suas props padrão:

```vue
<template>
  <!-- Sempre use o prefixo U -->
  <UButton color="primary" variant="solid" size="md">
    Botão
  </UButton>
  
  <!-- Use ui prop para customização -->
  <UCard :ui="{ body: 'p-8' }">
    Conteúdo
  </UCard>
</template>
```

### 2. Composables GSAP

```typescript
// composables/useAnimations.ts
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

export const useAnimations = () => {
  const fadeInUp = (element: string | Element) => {
    return gsap.from(element, {
      y: 50,
      opacity: 0,
      duration: 1,
      ease: 'power3.out'
    })
  }

  const scrollReveal = (element: string | Element) => {
    return gsap.from(element, {
      scrollTrigger: {
        trigger: element,
        start: 'top 80%',
        toggleActions: 'play none none reverse'
      },
      y: 100,
      opacity: 0,
      duration: 1.2
    })
  }

  return {
    fadeInUp,
    scrollReveal
  }
}
```

### 3. Internacionalização

```vue
<script setup lang="ts">
const { t, locale } = useI18n()
const localePath = useLocalePath()
</script>

<template>
  <div>
    <h1>{{ t('hero.title') }}</h1>
    <UButton :to="localePath('/about')">
      {{ t('nav.about') }}
    </UButton>
  </div>
</template>
```

### 4. Store Pinia

```typescript
// stores/theme.ts
import { defineStore } from 'pinia'

export const useThemeStore = defineStore('theme', () => {
  const colorMode = useColorMode()
  
  const toggleTheme = () => {
    colorMode.preference = colorMode.value === 'dark' ? 'light' : 'dark'
  }
  
  return {
    colorMode,
    toggleTheme
  }
})
```

### 5. Responsividade

```vue
<template>
  <!-- Use as classes responsive do Tailwind -->
  <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
    <UCard v-for="item in items" :key="item.id" />
  </div>
  
  <!-- Componentes Nuxt UI já são responsivos -->
  <UContainer>
    <UButton 
      size="sm"
      class="md:size-md lg:size-lg"
    >
      Responsivo
    </UButton>
  </UContainer>
</template>
```

## Componentes Principais do Nuxt UI para Portfolio

### Layout
- `UApp` - Wrapper principal da aplicação
- `UContainer` - Container responsivo com max-width
- `UHeader` - Header com navegação
- `UFooter` - Footer do site

### Navegação
- `UNavigationMenu` - Menu de navegação principal
- `UButton` - Botões de ação
- `ULink` - Links estilizados

### Conteúdo
- `UCard` - Cards para projetos/skills
- `UPageHero` - Hero section
- `UPageSection` - Seções da página
- `UPageGrid` - Grid responsivo
- `UIcon` - Ícones (200k+ disponíveis)

### Formulários (Contact)
- `UForm` - Formulário com validação
- `UFormField` - Campos de formulário
- `UInput` - Input de texto
- `UTextarea` - Área de texto
- `UButton` - Botão de submit

### Utilitários
- `UColorModeButton` - Toggle dark/light mode
- `UTooltip` - Tooltips informativos
- `UBadge` - Badges para tags/skills
- `UAvatar` - Avatar/foto de perfil

## Animações GSAP Recomendadas

### 1. Hero Section
```typescript
const animateHero = () => {
  const tl = gsap.timeline()
  
  tl.from('.hero-title', {
    y: 100,
    opacity: 0,
    duration: 1,
    ease: 'power4.out'
  })
  .from('.hero-subtitle', {
    y: 50,
    opacity: 0,
    duration: 0.8,
    ease: 'power3.out'
  }, '-=0.5')
  .from('.hero-cta', {
    scale: 0.8,
    opacity: 0,
    duration: 0.6,
    ease: 'back.out(1.7)'
  }, '-=0.3')
}
```

### 2. Scroll Reveal
```typescript
gsap.from('.project-card', {
  scrollTrigger: {
    trigger: '.projects-section',
    start: 'top center',
    toggleActions: 'play none none reverse'
  },
  y: 100,
  opacity: 0,
  stagger: 0.2,
  duration: 1
})
```

### 3. Parallax Effect
```typescript
gsap.to('.parallax-element', {
  scrollTrigger: {
    trigger: '.parallax-section',
    scrub: 1
  },
  y: -100,
  ease: 'none'
})
```

## Theme Customization (app.config.ts)

```typescript
export default defineAppConfig({
  ui: {
    colors: {
      primary: 'blue',
      neutral: 'slate'
    },
    button: {
      defaultVariants: {
        size: 'md',
        color: 'primary'
      }
    },
    card: {
      slots: {
        root: 'transition-all duration-300 hover:shadow-xl'
      }
    }
  }
})
```

## Boas Práticas

1. **Performance**:
   - Use `lazy` components quando apropriado
   - Otimize imagens com @nuxt/image
   - Lazy load animações pesadas

2. **Acessibilidade**:
   - Componentes Nuxt UI já são WAI-ARIA compliant
   - Adicione alt text em imagens
   - Mantenha contraste adequado

3. **SEO**:
   - Use `useSeoMeta` para meta tags
   - Configure i18n para múltiplos idiomas
   - Adicione structured data

4. **Animações**:
   - Use `prefers-reduced-motion` para acessibilidade
   - Não anime no primeiro load se não necessário
   - Kill timelines do GSAP no onUnmounted

## Comandos Úteis

```bash
# Desenvolvimento
npm run dev

# Build
npm run build

# Preview
npm run preview

# Generate static
npm run generate

# Lint
npm run lint
```

## Recursos Adicionais

- 📚 **Nuxt UI Docs**: https://ui.nuxt.com
- 🎨 **Figma Kit**: https://go.nuxt.com/figma-ui
- 🔍 **Ícones**: https://icones.js.org
- 📖 **GSAP Docs**: https://gsap.com/docs/v3/
- 🌍 **i18n Nuxt**: https://i18n.nuxtjs.org

## Quando Pedir Ajuda ao MCP

Use o MCP do Nuxt UI quando:
- ❓ Não souber qual componente usar
- 📝 Precisar de exemplos de código
- 🎨 Quiser customizar um componente
- 🔍 Buscar props ou métodos disponíveis
- 🚀 Implementar padrões complexos

**Exemplo**: "Preciso criar um formulário de contato com validação. Qual o melhor componente e como implementar?"
