import { defineStore } from 'pinia'
import { computed, ref } from 'vue'

export interface Skill {
  name: string
  icon: string
  level: number
  category: 'frontend' | 'backend' | 'tools' | 'other'
}

export interface Project {
  id: string
  title: string
  description: string
  image: string
  technologies: string[]
  demoUrl?: string
  githubUrl?: string
  featured?: boolean
}

export interface SocialLink {
  name: string
  icon: string
  url: string
}

export interface ContactInfo {
  email: string
  phone?: string
  location: string
}

export const usePortfolioStore = defineStore('portfolio', () => {
  // State
  const skills = ref<Skill[]>([
    // Frontend
    { name: 'Vue.js', icon: 'i-simple-icons-vuedotjs', level: 95, category: 'frontend' },
    { name: 'Nuxt', icon: 'i-simple-icons-nuxtdotjs', level: 90, category: 'frontend' },
    { name: 'React', icon: 'i-simple-icons-react', level: 50, category: 'frontend' },
    { name: 'Angular', icon: 'i-simple-icons-angular', level: 50, category: 'frontend' },
    { name: 'Tailwind CSS', icon: 'i-simple-icons-tailwindcss', level: 95, category: 'frontend' },
    { name: 'Pinia', icon: 'i-simple-icons-pinia', level: 90, category: 'frontend' },
    
    // Backend
    { name: 'Node.js', icon: 'i-simple-icons-nodedotjs', level: 85, category: 'backend' },
    { name: 'Java', icon: 'i-simple-icons-openjdk', level: 30, category: 'backend' },
    { name: '.NET', icon: 'i-simple-icons-dotnet', level: 30, category: 'backend' },
    { name: 'Python', icon: 'i-simple-icons-python', level: 50, category: 'backend' },
    { name: 'Prisma', icon: 'i-simple-icons-prisma', level: 80, category: 'backend' },
    { name: 'PostgreSQL', icon: 'i-simple-icons-postgresql', level: 85, category: 'backend' },
    
    // Tools
    { name: 'Git', icon: 'i-simple-icons-git', level: 90, category: 'tools' },
    { name: 'GitHub', icon: 'i-simple-icons-github', level: 90, category: 'tools' },
    { name: 'VS Code', icon: 'i-simple-icons-visualstudiocode', level: 95, category: 'tools' },
    { name: 'AWS', icon: 'i-simple-icons-amazonaws', level: 50, category: 'tools' },
    { name: 'Linux', icon: 'i-simple-icons-linux', level: 50, category: 'tools' }
  ])

  const projects = ref<Project[]>([
    {
      id: '1',
      title: 'E-commerce Platform',
      description: 'Plataforma completa de e-commerce com carrinho, pagamentos e dashboard administrativo.',
      image: 'https://picsum.photos/800/600?random=1',
      technologies: ['Nuxt', 'Vue', 'Tailwind CSS', 'Pinia', 'Stripe'],
      demoUrl: '#',
      githubUrl: '#',
      featured: true
    },
    {
      id: '2',
      title: 'Task Management App',
      description: 'Aplicativo de gerenciamento de tarefas com arrastar e soltar, colaboração em tempo real.',
      image: 'https://picsum.photos/800/600?random=2',
      technologies: ['Vue', 'TypeScript', 'Firebase', 'Vuetify'],
      demoUrl: '#',
      githubUrl: '#',
      featured: true
    },
    {
      id: '3',
      title: 'Weather Dashboard',
      description: 'Dashboard meteorológico com previsões, mapas interativos e alertas personalizados.',
      image: 'https://picsum.photos/800/600?random=3',
      technologies: ['React', 'Next.js', 'Chart.js', 'OpenWeather API'],
      demoUrl: '#',
      githubUrl: '#',
      featured: false
    }
  ])

  const socialLinks = ref<SocialLink[]>([
    { name: 'GitHub', icon: 'i-simple-icons-github', url: 'https://github.com/GabrielInacior' },
    { name: 'LinkedIn', icon: 'i-simple-icons-linkedin', url: 'https://www.linkedin.com/in/gabriel-in%C3%A1cio-rodrigues-silva-072029220/' }
  ])

  const contactInfo = ref<ContactInfo>({
    email: 'gabrielinaciodev47@gmail.com',
    phone: '',
    location: 'São Paulo, Brasil'
  })

  // Getters
  const featuredProjects = computed(() => 
    projects.value.filter((p: Project) => p.featured)
  )

  const skillsByCategory = computed(() => {
    const categories = {} as Record<string, Skill[]>
    for (const skill of skills.value) {
      if (!categories[skill.category]) {
        categories[skill.category] = []
      }
      categories[skill.category].push(skill)
    }
    return categories
  })

  // Actions
  function addProject(project: Project) {
    projects.value.push(project)
  }

  function updateProject(id: string, updates: Partial<Project>) {
    const index = projects.value.findIndex((p: Project) => p.id === id)
    if (index !== -1) {
      projects.value[index] = { ...projects.value[index], ...updates }
    }
  }

  function removeProject(id: string) {
    projects.value = projects.value.filter((p: Project) => p.id !== id)
  }

  return {
    // State
    skills,
    projects,
    socialLinks,
    contactInfo,
    
    // Getters
    featuredProjects,
    skillsByCategory,
    
    // Actions
    addProject,
    updateProject,
    removeProject
  }
})
