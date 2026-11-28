import { fetchApi } from '../lib/api';

export interface ProjectSuggestion {
  id: string;
  title: string;
  slug: string;
  price: number;
  currency: string;
  category: {
    name: string;
    slug: string;
  };
}

export interface CategoryItem {
  id: string;
  name: string;
  slug: string;
  description: string;
  icon: string;
  _count?: {
    projects: number;
  };
}

export const ApiService = {
  async getSearchSuggestions(query: string): Promise<ProjectSuggestion[]> {
    if (!query || query.trim().length < 2) return [];
    const res = await fetchApi<ProjectSuggestion[]>(
      `/projects/search-suggestions?q=${encodeURIComponent(query.trim())}`
    );
    return res.success && Array.isArray(res.data) ? res.data : [];
  },

  async subscribeNewsletter(email: string) {
    return fetchApi('/newsletter/subscribe', {
      method: 'POST',
      body: JSON.stringify({ email }),
    });
  },

  async getCategories(): Promise<CategoryItem[]> {
    const res = await fetchApi<CategoryItem[]>('/categories');
    return res.success && Array.isArray(res.data) ? res.data : [];
  },

  async getTrendingProjects() {
    return fetchApi('/projects/trending');
  },

  async getFeaturedProjects() {
    return fetchApi('/projects/featured');
  },
};

