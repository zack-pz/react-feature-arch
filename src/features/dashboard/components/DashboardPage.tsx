import { useDashboardData } from '../hooks/useDashboardData'

export function DashboardPage() {
  const { data, isPending, isError } = useDashboardData()

  if (isPending) return <p>Loading...</p>
  if (isError) return <p>Error loading dashboard data.</p>

  return (
    <div>
      <h1>Dashboard</h1>
      <ul>
        <li>Total Users: {data.totalUsers}</li>
        <li>Active Users: {data.activeUsers}</li>
        <li>Revenue: ${data.revenue}</li>
      </ul>
    </div>
  )
}
