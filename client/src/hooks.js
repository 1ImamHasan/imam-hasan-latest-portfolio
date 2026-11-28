import { useQuery } from '@tanstack/react-query'
import { get } from './api/client'

export const FALLBACK_SETTINGS = {
  name: 'Imam Hasan',
  tagline: 'I build fast, good-looking websites and make sure people find them.',
  skills: [], social: {},
}
export const useSettings = () => {
  const q = useQuery({ queryKey: ['settings'], queryFn: () => get('/settings') })
  return { ...q, data: q.data || FALLBACK_SETTINGS }
}
export const useProjects = (params) => useQuery({ queryKey: ['projects', params], queryFn: () => get('/projects', params) })
export const useProject = (slug) => useQuery({ queryKey: ['project', slug], queryFn: () => get(`/projects/${slug}`) })
export const useReviews = () => useQuery({ queryKey: ['reviews'], queryFn: () => get('/reviews') })
export const useServices = () => useQuery({ queryKey: ['services'], queryFn: () => get('/services') })
