import axios from 'axios'

export interface GitHubRepo {
  id: number
  name: string
  full_name: string
  description: string | null
  html_url: string
  homepage: string | null
  stargazers_count: number
  forks_count: number
  language: string | null
  topics: string[]
  created_at: string
  updated_at: string
  pushed_at: string
}

export const useGitHub = () => {
  /**
   * Busca repositórios públicos de um usuário do GitHub
   * @param username - Nome de usuário do GitHub
   * @param options - Opções de busca
   */
  const getRepositories = async (
    username: string,
    options?: {
      sort?: 'created' | 'updated' | 'pushed' | 'full_name'
      direction?: 'asc' | 'desc'
      per_page?: number
      page?: number
    }
  ): Promise<GitHubRepo[]> => {
    try {
      const response = await axios.get<GitHubRepo[]>(
        `https://api.github.com/users/${username}/repos`,
        {
          params: {
            sort: options?.sort || 'updated',
            direction: options?.direction || 'desc',
            per_page: options?.per_page || 30,
            page: options?.page || 1
          },
          headers: {
            'Accept': 'application/vnd.github.v3+json'
          }
        }
      )
      
      return response.data
    } catch (error) {
      console.error('Error fetching GitHub repositories:', error)
      return []
    }
  }

  /**
   * Busca repositórios em destaque (com mais estrelas ou mais recentes)
   * @param username - Nome de usuário do GitHub
   * @param limit - Número máximo de repositórios
   */
  const getFeaturedRepositories = async (
    username: string,
    limit: number = 6
  ): Promise<GitHubRepo[]> => {
    const repos = await getRepositories(username, {
      sort: 'updated',
      direction: 'desc',
      per_page: 100
    })
    
    // Filtra repositórios que não são forks e ordena por estrelas
    return repos
      .filter(repo => !repo.full_name.includes('/fork'))
      .sort((a, b) => b.stargazers_count - a.stargazers_count)
      .slice(0, limit)
  }

  /**
   * Formata a data de um repositório
   */
  const formatRepoDate = (dateString: string): string => {
    const date = new Date(dateString)
    return new Intl.DateTimeFormat('pt-BR', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    }).format(date)
  }

  /**
   * Obtém a cor de uma linguagem de programação
   */
  const getLanguageColor = (language: string | null): string => {
    const colors: Record<string, string> = {
      'JavaScript': '#f1e05a',
      'TypeScript': '#3178c6',
      'Vue': '#42b883',
      'Python': '#3572A5',
      'Java': '#b07219',
      'HTML': '#e34c26',
      'CSS': '#563d7c',
      'Go': '#00ADD8',
      'Rust': '#dea584',
      'PHP': '#4F5D95'
    }
    
    return colors[language || ''] || '#858585'
  }

  return {
    getRepositories,
    getFeaturedRepositories,
    formatRepoDate,
    getLanguageColor
  }
}
