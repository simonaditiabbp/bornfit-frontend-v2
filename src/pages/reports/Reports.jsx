import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { Download, Filter, AlertCircle } from 'lucide-react'
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import { reportService } from '../../services/reportService'

const Reports = () => {
  const [dateRange, setDateRange] = useState({
    startDate: new Date(new Date().setMonth(new Date().getMonth() - 1)).toISOString().split('T')[0],
    endDate: new Date().toISOString().split('T')[0],
  })

  const { data: reportData, isLoading, error } = useQuery({
    queryKey: ['reports', dateRange],
    queryFn: async () => {
      const response = await reportService.getAnalytics(dateRange)
      return response.data || {}
    },
  })

  const COLORS = ['#3b82f6', '#22c55e', '#f59e0b', '#ef4444', '#8b5cf6']

  return (
    <div>
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Reports & Analytics</h1>
          <p className="text-gray-600 mt-1">Analisis bisnis dan laporan</p>
        </div>
        <button className="btn btn-primary flex items-center">
          <Download className="w-5 h-5 mr-2" />
          Export Report
        </button>
      </div>

      {/* Filters */}
      <div className="card mb-6">
        <div className="flex items-center space-x-4">
          <Filter className="w-5 h-5 text-gray-400" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 flex-1">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Start Date
              </label>
              <input
                type="date"
                value={dateRange.startDate}
                onChange={(e) => setDateRange({ ...dateRange, startDate: e.target.value })}
                className="input"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                End Date
              </label>
              <input
                type="date"
                value={dateRange.endDate}
                onChange={(e) => setDateRange({ ...dateRange, endDate: e.target.value })}
                className="input"
              />
            </div>
          </div>
        </div>
      </div>

      {isLoading ? (
        <div className="text-center py-12 text-gray-500">Loading...</div>
      ) : error ? (
        <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg flex items-start">
          <AlertCircle className="w-5 h-5 text-yellow-600 mr-2 flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-sm text-yellow-800">Gagal memuat data reports.</p>
            <p className="text-xs text-yellow-600 mt-1">Error: {error.message}</p>
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          {/* Summary Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="card">
              <p className="text-sm text-gray-600 mb-1">Total Revenue</p>
              <p className="text-2xl font-bold text-gray-900">
                Rp {(reportData?.totalRevenue || 0).toLocaleString('id-ID')}
              </p>
            </div>
            <div className="card">
              <p className="text-sm text-gray-600 mb-1">New Members</p>
              <p className="text-2xl font-bold text-gray-900">{reportData?.newMembers || 0}</p>
            </div>
            <div className="card">
              <p className="text-sm text-gray-600 mb-1">Active Memberships</p>
              <p className="text-2xl font-bold text-gray-900">{reportData?.activeMemberships || 0}</p>
            </div>
            <div className="card">
              <p className="text-sm text-gray-600 mb-1">Total Check-ins</p>
              <p className="text-2xl font-bold text-gray-900">{reportData?.totalCheckins || 0}</p>
            </div>
          </div>

          {/* Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Revenue Trend */}
            <div className="card">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Revenue Trend</h3>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={reportData?.revenueTrend || []}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="date" />
                  <YAxis />
                  <Tooltip formatter={(value) => `Rp ${value.toLocaleString('id-ID')}`} />
                  <Legend />
                  <Line type="monotone" dataKey="revenue" stroke="#3b82f6" name="Revenue" />
                </LineChart>
              </ResponsiveContainer>
            </div>

            {/* Membership Distribution */}
            <div className="card">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Membership Plans</h3>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={reportData?.membershipDistribution || []}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={(entry) => entry.name}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {(reportData?.membershipDistribution || []).map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>

            {/* Check-in Activity */}
            <div className="card">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Daily Check-ins</h3>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={reportData?.checkinActivity || []}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="day" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="checkins" fill="#22c55e" name="Check-ins" />
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* Class Popularity */}
            <div className="card">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Popular Classes</h3>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={reportData?.classPopularity || []} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis type="number" />
                  <YAxis dataKey="name" type="category" width={100} />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="bookings" fill="#8b5cf6" name="Bookings" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Reports
