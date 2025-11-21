import { useQuery } from '@tanstack/react-query'
import { useAuth } from '../../hooks/useAuth'
import { Users, CreditCard, Calendar, TrendingUp } from 'lucide-react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import { reportService } from '../../services/reportService'

const Dashboard = () => {
  const { user } = useAuth()

  // Fetch dashboard stats (admin only)
  const { data: stats, isLoading } = useQuery({
    queryKey: ['dashboard-stats'],
    queryFn: async () => {
      const response = await reportService.getDashboardStats()
      return response.data
    },
    enabled: user?.role === 'admin',
  })

  // Sample data untuk chart
  const chartData = [
    { month: 'Jan', members: 40, revenue: 24000000 },
    { month: 'Feb', members: 55, revenue: 33000000 },
    { month: 'Mar', members: 65, revenue: 39000000 },
    { month: 'Apr', members: 80, revenue: 48000000 },
    { month: 'May', members: 75, revenue: 45000000 },
    { month: 'Jun', members: 90, revenue: 54000000 },
  ]

  const statCards = [
    {
      title: 'Total Members',
      value: stats?.totalMembers || 0,
      icon: Users,
      color: 'bg-blue-500',
      change: '+12%'
    },
    {
      title: 'Active Memberships',
      value: stats?.activeMemberships || 0,
      icon: CreditCard,
      color: 'bg-green-500',
      change: '+8%'
    },
    {
      title: 'Today Check-ins',
      value: stats?.todayCheckins || 0,
      icon: Calendar,
      color: 'bg-purple-500',
      change: '+15%'
    },
    {
      title: 'Monthly Revenue',
      value: `Rp ${(stats?.monthlyRevenue || 0).toLocaleString('id-ID')}`,
      icon: TrendingUp,
      color: 'bg-orange-500',
      change: '+23%'
    },
  ]

  return (
    <div>
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600 mt-1">
          Selamat datang kembali, {user?.fullName}!
        </p>
      </div>

      {/* Stats Cards */}
      {user?.role === 'admin' && (
        <>
          {isLoading ? (
            <div className="text-center py-12 text-gray-500">Loading stats...</div>
          ) : (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {statCards.map((stat, index) => (
              <div key={index} className="card">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">{stat.title}</p>
                    <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                    <p className="text-sm text-green-600 mt-2">{stat.change} from last month</p>
                  </div>
                  <div className={`w-12 h-12 ${stat.color} rounded-lg flex items-center justify-center`}>
                    <stat.icon className="w-6 h-6 text-white" />
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Member Growth */}
            <div className="card">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Member Growth</h3>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="members" fill="#3b82f6" name="Members" />
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* Revenue Chart */}
            <div className="card">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Revenue Trend</h3>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip 
                    formatter={(value) => `Rp ${value.toLocaleString('id-ID')}`}
                  />
                  <Legend />
                  <Bar dataKey="revenue" fill="#22c55e" name="Revenue (Rp)" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
            </>
          )}
        </>
      )}

      {/* Member Dashboard */}
      {user?.role === 'member' && (
        <div className="space-y-6">
          <div className="card">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">My Membership</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <p className="text-sm text-gray-600">Status</p>
                <p className="text-lg font-semibold text-green-600">Active</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Plan</p>
                <p className="text-lg font-semibold text-gray-900">Premium Monthly</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Valid Until</p>
                <p className="text-lg font-semibold text-gray-900">31 Dec 2024</p>
              </div>
            </div>
          </div>

          <div className="card">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Quick Actions</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <button className="btn btn-primary">Book Class</button>
              <button className="btn btn-primary">Book PT Session</button>
              <button className="btn btn-outline">View History</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Dashboard
