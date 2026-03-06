import { z } from 'zod'

export const dashboardStatsSchema = z.object({
  totalUsers: z.number(),
  activeUsers: z.number(),
  revenue: z.number(),
})

export type DashboardStats = z.infer<typeof dashboardStatsSchema>
