import { useState } from 'react'
import { useMutation, useQueryClient, useQuery } from '@tanstack/react-query'
import { ScanBarcode, UserCheck, X } from 'lucide-react'
import { checkinService } from '../../services/checkinService'
import toast from 'react-hot-toast'

const CheckIn = () => {
  const [barcode, setBarcode] = useState('')
  const [memberInfo, setMemberInfo] = useState(null)
  const queryClient = useQueryClient()

  // Get today's check-ins
  const { data: recentCheckins } = useQuery({
    queryKey: ['today-checkins'],
    queryFn: async () => {
      const response = await checkinService.getTodayCheckins()
      return response.data || []
    },
    refetchInterval: 30000, // Refresh every 30 seconds
  })

  const checkInMutation = useMutation({
    mutationFn: async (barcodeValue) => {
      const response = await checkinService.checkIn(barcodeValue)
      return response.data
    },
    onSuccess: (data) => {
      setMemberInfo(data)
      toast.success('Check-in berhasil!')
      queryClient.invalidateQueries(['dashboard-stats'])
      queryClient.invalidateQueries(['today-checkins'])
      setBarcode('')
    },
    onError: (error) => {
      toast.error(error.response?.data?.message || 'Check-in gagal')
    },
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    if (barcode.trim()) {
      checkInMutation.mutate(barcode.trim())
    }
  }

  const handleClear = () => {
    setBarcode('')
    setMemberInfo(null)
  }

  return (
    <div className="max-w-2xl mx-auto">
      {/* Header */}
      <div className="text-center mb-8">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-100 rounded-full mb-4">
          <UserCheck className="w-8 h-8 text-primary-600" />
        </div>
        <h1 className="text-3xl font-bold text-gray-900">Member Check-In</h1>
        <p className="text-gray-600 mt-2">Scan member barcode untuk check-in</p>
      </div>

      {/* Barcode Scanner */}
      <div className="card mb-6">
        <form onSubmit={handleSubmit}>
          <div className="relative">
            <ScanBarcode className="absolute left-3 top-1/2 -translate-y-1/2 w-6 h-6 text-gray-400" />
            <input
              type="text"
              value={barcode}
              onChange={(e) => setBarcode(e.target.value)}
              placeholder="Scan atau masukkan member ID..."
              className="input pl-12 text-lg"
              autoFocus
            />
          </div>
          <div className="flex space-x-4 mt-4">
            <button
              type="submit"
              disabled={!barcode.trim() || checkInMutation.isPending}
              className="btn btn-primary flex-1"
            >
              {checkInMutation.isPending ? 'Processing...' : 'Check In'}
            </button>
            <button
              type="button"
              onClick={handleClear}
              className="btn btn-outline"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </form>
      </div>

      {/* Member Info */}
      {memberInfo && (
        <div className="card bg-green-50 border-green-200">
          <div className="flex items-center mb-4">
            <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center">
              <UserCheck className="w-6 h-6 text-white" />
            </div>
            <div className="ml-4">
              <h3 className="text-lg font-bold text-gray-900">Check-in Berhasil!</h3>
              <p className="text-sm text-gray-600">
                {new Date().toLocaleString('id-ID', {
                  dateStyle: 'full',
                  timeStyle: 'short'
                })}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 mt-4 pt-4 border-t border-green-200">
            <div>
              <p className="text-sm text-gray-600">Member Name</p>
              <p className="font-semibold text-gray-900">{memberInfo.user?.fullName}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Member ID</p>
              <p className="font-semibold text-gray-900">{memberInfo.user?.memberId}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Membership</p>
              <p className="font-semibold text-gray-900">{memberInfo.membership?.plan?.name}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Valid Until</p>
              <p className="font-semibold text-gray-900">
                {new Date(memberInfo.membership?.endDate).toLocaleDateString('id-ID')}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Recent Check-ins */}
      <div className="card mt-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Check-ins</h3>
        <div className="space-y-3">
          {recentCheckins && recentCheckins.length > 0 ? (
            recentCheckins.slice(0, 5).map((checkin) => (
              <div key={checkin.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div>
                  <p className="font-medium text-gray-900">{checkin.user?.fullName || 'Unknown'}</p>
                  <p className="text-sm text-gray-600">
                    {checkin.checkinTime ? new Date(checkin.checkinTime).toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }) : '-'}
                  </p>
                </div>
                <span className="px-2 py-1 text-xs font-semibold rounded-full bg-green-100 text-green-800">
                  Checked In
                </span>
              </div>
            ))
          ) : (
            <p className="text-center text-gray-500 py-4">No check-ins today</p>
          )}
        </div>
      </div>
    </div>
  )
}

export default CheckIn
