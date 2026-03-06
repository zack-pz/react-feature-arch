import { useQuery } from '@tanstack/react-query'
import { fetchDashboardStats } from '../services/dashboard.api'

export function useDashboardData() {
  return useQuery({
    queryKey: ['dashboard', 'stats'],
    queryFn: fetchDashboardStats,
  })
}
