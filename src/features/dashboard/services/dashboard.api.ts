import { dashboardStatsSchema } from '../schemas/dashboard.schema'
import type { DashboardStats } from '../schemas/dashboard.schema'

export async function fetchDashboardStats(): Promise<DashboardStats> {
  // TODO: replace with actual API call
  const data = {
    totalUsers: 1234,
    activeUsers: 567,
    revenue: 89012,
  }
  return dashboardStatsSchema.parse(data)
}
