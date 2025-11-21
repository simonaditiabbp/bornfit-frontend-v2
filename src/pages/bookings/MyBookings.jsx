import { useState } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { Calendar, Clock, User, X, AlertCircle } from 'lucide-react'
import { bookingService } from '../../services/bookingService'
import { format } from 'date-fns'
import toast from 'react-hot-toast'
import ConfirmDialog from '../../components/common/ConfirmDialog'

const MyBookings = () => {
  const [filter, setFilter] = useState('all')
  const [showCancelDialog, setShowCancelDialog] = useState(false)
  const [bookingToCancel, setBookingToCancel] = useState(null)
  const queryClient = useQueryClient()

  const { data: bookings, isLoading, error } = useQuery({
    queryKey: ['my-bookings', filter],
    queryFn: async () => {
      const params = {}
      if (filter !== 'all') params.type = filter
      const response = await bookingService.getMyBookings(params)
      return response.data || []
    },
  })

  const cancelMutation = useMutation({
    mutationFn: bookingService.cancelBooking,
    onSuccess: () => {
      queryClient.invalidateQueries(['my-bookings'])
      toast.success('Booking cancelled successfully!')
      setShowCancelDialog(false)
      setBookingToCancel(null)
    },
    onError: (error) => {
      toast.error(error.response?.data?.message || 'Failed to cancel booking')
    },
  })

  const handleCancelClick = (booking) => {
    setBookingToCancel(booking)
    setShowCancelDialog(true)
  }

  const confirmCancel = () => {
    if (bookingToCancel) {
      cancelMutation.mutate(bookingToCancel.id)
    }
  }

  const getStatusBadge = (status) => {
    const badges = {
      booked: 'bg-blue-100 text-blue-800',
      completed: 'bg-green-100 text-green-800',
      cancelled: 'bg-red-100 text-red-800',
    }
    return badges[status] || 'bg-gray-100 text-gray-800'
  }

  const getTypeBadge = (type) => {
    const badges = {
      class: 'bg-purple-100 text-purple-800',
      pt: 'bg-orange-100 text-orange-800',
    }
    return badges[type] || 'bg-gray-100 text-gray-800'
  }

  return (
    <div>
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900">My Bookings</h1>
        <p className="text-gray-600 mt-1">Kelola booking class & PT session Anda</p>
      </div>

      {/* Filters */}
      <div className="card mb-6">
        <div className="flex gap-4">
          <button
            onClick={() => setFilter('all')}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              filter === 'all'
                ? 'bg-primary-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            All Bookings
          </button>
          <button
            onClick={() => setFilter('class')}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              filter === 'class'
                ? 'bg-primary-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            Classes
          </button>
          <button
            onClick={() => setFilter('pt')}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              filter === 'pt'
                ? 'bg-primary-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            PT Sessions
          </button>
        </div>
      </div>

      {/* Error Display */}
      {error && (
        <div className="card mb-6 bg-yellow-50 border border-yellow-200">
          <div className="flex items-start">
            <AlertCircle className="w-5 h-5 text-yellow-600 mr-2 flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-sm text-yellow-800">Failed to load bookings.</p>
              <p className="text-xs text-yellow-600 mt-1">Error: {error.message}</p>
            </div>
          </div>
        </div>
      )}

      {/* Bookings List */}
      <div className="space-y-4">
        {isLoading ? (
          <div className="card text-center py-12 text-gray-500">
            Loading bookings...
          </div>
        ) : bookings?.length === 0 ? (
          <div className="card text-center py-12 text-gray-500">
            <p className="text-lg font-medium">No bookings found</p>
            <p className="text-sm mt-2">Book a class or PT session to get started!</p>
          </div>
        ) : (
          bookings?.map((booking) => (
            <div key={booking.id} className="card hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-3">
                    <span className={`px-3 py-1 text-xs font-semibold rounded-full ${getTypeBadge(booking.bookingType)}`}>
                      {booking.bookingType?.toUpperCase()}
                    </span>
                    <span className={`px-3 py-1 text-xs font-semibold rounded-full ${getStatusBadge(booking.status)}`}>
                      {booking.status}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-gray-900 mb-2">
                    {booking.class?.classType?.name || booking.ptSession?.trainer?.user?.name || 'Session'}
                  </h3>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-sm text-gray-600">
                    <div className="flex items-center">
                      <Calendar className="w-4 h-4 mr-2 text-gray-400" />
                      <span>
                        {booking.class?.startTime 
                          ? format(new Date(booking.class.startTime), 'dd MMM yyyy')
                          : booking.ptSession?.startTime
                          ? format(new Date(booking.ptSession.startTime), 'dd MMM yyyy')
                          : 'N/A'
                        }
                      </span>
                    </div>

                    <div className="flex items-center">
                      <Clock className="w-4 h-4 mr-2 text-gray-400" />
                      <span>
                        {booking.class?.startTime && booking.class?.endTime
                          ? `${format(new Date(booking.class.startTime), 'HH:mm')} - ${format(new Date(booking.class.endTime), 'HH:mm')}`
                          : booking.ptSession?.startTime && booking.ptSession?.endTime
                          ? `${format(new Date(booking.ptSession.startTime), 'HH:mm')} - ${format(new Date(booking.ptSession.endTime), 'HH:mm')}`
                          : 'N/A'
                        }
                      </span>
                    </div>

                    {booking.bookingType === 'class' && booking.class?.trainer && (
                      <div className="flex items-center">
                        <User className="w-4 h-4 mr-2 text-gray-400" />
                        <span>Trainer: {booking.class.trainer.user?.name}</span>
                      </div>
                    )}
                  </div>

                  {booking.packageUsed && (
                    <div className="mt-2 text-sm text-gray-500">
                      Package: {booking.packageUsed.plan?.name}
                    </div>
                  )}
                </div>

                {/* Cancel Button */}
                {booking.status === 'booked' && (
                  <button
                    onClick={() => handleCancelClick(booking)}
                    className="ml-4 p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                    title="Cancel Booking"
                  >
                    <X className="w-5 h-5" />
                  </button>
                )}
              </div>
            </div>
          ))
        )}
      </div>

      {/* Cancel Confirmation */}
      <ConfirmDialog
        isOpen={showCancelDialog}
        onClose={() => {
          setShowCancelDialog(false)
          setBookingToCancel(null)
        }}
        onConfirm={confirmCancel}
        title="Cancel Booking"
        message={`Are you sure you want to cancel this ${bookingToCancel?.bookingType} booking? This action cannot be undone.`}
        confirmText="Cancel Booking"
      />
    </div>
  )
}

export default MyBookings
