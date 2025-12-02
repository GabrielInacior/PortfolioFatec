# 🚀 Portfolio Profissional - Nuxt UI

Portfolio moderno e responsivo desenvolvido com as tecnologias mais avançadas do mercado.

![Nuxt UI](https://img.shields.io/badge/Nuxt-00DC82?style=for-the-badge&logo=nuxt.js&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![GSAP](https://img.shields.io/badge/GSAP-88CE02?style=for-the-badge&logo=greensock&logoColor=white)

## ✨ Características

### 🎨 Design & UX
- ✅ **Design Moderno**: Interface limpa e profissional com Nuxt UI v4
- ✅ **Responsivo**: Mobile-first design que funciona em todos os dispositivos
- ✅ **Dark Mode**: Tema claro/escuro com transições suaves
- ✅ **Animações**: Animações impressionantes com GSAP e ScrollTrigger
- ✅ **Acessível**: Componentes WAI-ARIA compliant do Nuxt UI

### 🌍 Internacionalização
- ✅ **3 Idiomas**: Português (BR), Inglês e Espanhol
- ✅ **i18n**: Sistema completo de internacionalização
- ✅ **SEO Otimizado**: Meta tags e URLs localizadas

### 🛠️ Tecnologia
- ✅ **Nuxt 3**: Framework Vue.js de última geração
- ✅ **TypeScript**: Tipagem estática para código robusto
- ✅ **Nuxt UI v4**: 100+ componentes prontos para produção
- ✅ **Tailwind CSS v4**: Performance excepcional
- ✅ **Pinia**: State management moderno
- ✅ **GSAP**: Animações profissionais de alta performance

### 📦 Recursos
- ✅ **200k+ Ícones**: Acesso via @nuxt/icon (Iconify)
- ✅ **Otimização de Fontes**: @nuxt/fonts para carregamento otimizado
- ✅ **Imagens Otimizadas**: @nuxt/image com lazy loading
- ✅ **MCP Server**: Integração com documentação LLMs

## 🚀 Início Rápido

### Pré-requisitos
- Node.js 18+ 
- npm ou yarn ou pnpm

### Instalação

```bash
# Instale as dependências
npm install

# Inicie o servidor de desenvolvimento
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000) no seu navegador.

## 📁 Estrutura do Projeto

```
PortfolioFatec/
├── .github/
│   └── copilot-instructions.md   # Instruções para GitHub Copilot
├── .vscode/
│   └── mcp.json                  # Configuração MCP Server
├── assets/
│   └── css/
│       └── main.css              # Estilos globais + Tailwind
├── components/
│   ├── layout/
│   │   ├── Header.vue            # Header com navegação
│   │   └── Footer.vue            # Footer com redes sociais
│   └── sections/
│       ├── Hero.vue              # Seção Hero
│       ├── About.vue             # Sobre mim
│       ├── Skills.vue            # Habilidades
│       ├── Projects.vue          # Projetos
│       └── Contact.vue           # Formulário de contato
├── composables/
│   ├── useAnimations.ts          # Composables GSAP
│   └── useI18nHelpers.ts         # Helpers i18n
├── locales/
│   ├── pt-BR.json                # Traduções português
│   ├── en.json                   # Traduções inglês
│   └── es.json                   # Traduções espanhol
├── pages/
│   └── index.vue                 # Página principal
├── stores/
│   ├── theme.ts                  # Store de temas
│   └── portfolio.ts              # Dados do portfolio
├── app.config.ts                 # Configuração Nuxt UI
├── app.vue                       # App root
├── nuxt.config.ts                # Configuração Nuxt
└── tailwind.config.ts            # Configuração Tailwind
```

## 🎨 Personalização

### Cores do Tema

Edite `app.config.ts`:

```typescript
export default defineAppConfig({
  ui: {
    colors: {
      primary: 'blue', // Mude para sua cor preferida
      neutral: 'slate'
    }
  }
})
```

### Dados do Portfolio

Edite `stores/portfolio.ts` para adicionar/modificar:
- Skills e habilidades
- Projetos
- Links sociais
- Informações de contato

### Traduções

Adicione/edite traduções nos arquivos em `locales/`:
- `pt-BR.json` - Português
- `en.json` - Inglês
- `es.json` - Espanhol

## 🎭 Animações GSAP

O projeto inclui vários tipos de animações:

```typescript
// Importar composable
const { fadeInUp, scrollReveal, heroTimeline } = useAnimations()

// Usar em componentes
onMounted(() => {
  fadeInUp('.elemento')
  scrollReveal('.outro-elemento')
})
```

Tipos de animações disponíveis:
- `fadeIn` - Fade simples
- `fadeInUp/Down/Left/Right` - Fade com direção
- `scaleIn` - Scale com bounce
- `scrollReveal` - Reveal no scroll
- `staggerReveal` - Múltiplos elementos
- `parallax` - Efeito parallax
- `heroTimeline` - Animação do hero

## 🌐 Deploy

### Vercel (Recomendado)

```bash
# Build para produção
npm run build

# Deploy na Vercel
npx vercel
```

### Netlify

```bash
# Build para produção
npm run build

# Deploy
npx netlify deploy --prod
```

### Static (SSG)

```bash
# Gerar site estático
npm run generate

# Os arquivos estarão em .output/public
```

## 📚 Documentação Adicional

- [Nuxt 3](https://nuxt.com/docs)
- [Nuxt UI](https://ui.nuxt.com)
- [Tailwind CSS](https://tailwindcss.com)
- [GSAP](https://gsap.com/docs/v3/)
- [i18n](https://i18n.nuxtjs.org)

## 🤝 Contribuindo

Contribuições são bem-vindas! Sinta-se à vontade para abrir issues e pull requests.

## 📝 Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.

## 👨‍💻 Autor

**Gabriel Inácio**

- GitHub: [@GabrielInacior](https://github.com/GabrielInacior)

---

⭐ Se este projeto te ajudou, considere dar uma estrela no GitHub!
