import { useState } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { Calendar as CalendarIcon, Plus, Clock, User, AlertCircle, Edit, Trash2 } from 'lucide-react'
import { ptService } from '../../services/ptService'
import { format } from 'date-fns'
import toast from 'react-hot-toast'
import { useAuth } from '../../hooks/useAuth'
import PTSessionForm from '../../components/pt/PTSessionForm'
import ConfirmDialog from '../../components/common/ConfirmDialog'

const PTSchedule = () => {
  const [selectedDate, setSelectedDate] = useState(new Date())
  const [showForm, setShowForm] = useState(false)
  const [selectedSession, setSelectedSession] = useState(null)
  const [showDeleteDialog, setShowDeleteDialog] = useState(false)
  const [sessionToDelete, setSessionToDelete] = useState(null)
  const { user } = useAuth()
  const queryClient = useQueryClient()
  const isAdmin = user?.role === 'admin' || user?.role === 'staff'

  const { data: sessions, isLoading, error } = useQuery({
    queryKey: ['pt-schedule', format(selectedDate, 'yyyy-MM-dd')],
    queryFn: async () => {
      const response = await ptService.getSchedule({ date: format(selectedDate, 'yyyy-MM-dd') })
      return response.data || []
    },
  })

  const { data: trainers = [] } = useQuery({
    queryKey: ['trainers'],
    queryFn: async () => {
      const response = await ptService.getTrainers()
      return response.data || []
    },
  })

  const { data: packages = [] } = useQuery({
    queryKey: ['pt-packages'],
    queryFn: async () => {
      const response = await ptService.getPackages()
      return response.data || []
    },
  })

  const createMutation = useMutation({
    mutationFn: ptService.createSchedule,
    onSuccess: () => {
      queryClient.invalidateQueries(['pt-schedule'])
      toast.success('PT session created successfully!')
      setShowForm(false)
    },
    onError: (error) => {
      toast.error(error.response?.data?.message || 'Failed to create session')
    },
  })

  const updateMutation = useMutation({
    mutationFn: ({ id, data }) => ptService.updateSchedule(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries(['pt-schedule'])
      toast.success('PT session updated successfully!')
      setShowForm(false)
      setSelectedSession(null)
    },
    onError: (error) => {
      toast.error(error.response?.data?.message || 'Failed to update session')
    },
  })

  const deleteMutation = useMutation({
    mutationFn: ptService.deleteSchedule,
    onSuccess: () => {
      queryClient.invalidateQueries(['pt-schedule'])
      toast.success('PT session deleted successfully!')
      setShowDeleteDialog(false)
      setSessionToDelete(null)
    },
    onError: (error) => {
      toast.error(error.response?.data?.message || 'Failed to delete session')
    },
  })

  const handleCreate = () => {
    setSelectedSession(null)
    setShowForm(true)
  }

  const handleEdit = (session) => {
    setSelectedSession(session)
    setShowForm(true)
  }

  const handleDelete = (session) => {
    setSessionToDelete(session)
    setShowDeleteDialog(true)
  }

  const confirmDelete = () => {
    if (sessionToDelete) {
      deleteMutation.mutate(sessionToDelete.id)
    }
  }

  const handleSubmit = async (formData) => {
    if (selectedSession) {
      updateMutation.mutate({ id: selectedSession.id, data: formData })
    } else {
      createMutation.mutate(formData)
    }
  }

  const handleBookPT = async (sessionData) => {
    try {
      await ptService.bookSession(sessionData)
      toast.success('PT session booked successfully!')
    } catch (err) {
      toast.error(err.response?.data?.message || 'Booking failed')
    }
  }

  return (
    <div>
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Personal Training</h1>
          <p className="text-gray-600 mt-1">Jadwal PT dan booking</p>
        </div>
        {isAdmin && (
          <button onClick={handleCreate} className="btn btn-primary flex items-center">
            <Plus className="w-5 h-5 mr-2" />
            Add PT Session
          </button>
        )}
      </div>

      {/* Date Picker */}
      <div className="card mb-6">
        <div className="flex items-center space-x-4">
          <CalendarIcon className="w-5 h-5 text-gray-400" />
          <input
            type="date"
            value={format(selectedDate, 'yyyy-MM-dd')}
            onChange={(e) => setSelectedDate(new Date(e.target.value))}
            className="input"
          />
        </div>
      </div>

      {/* Schedule */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {error && (
          <div className="col-span-full p-4 bg-yellow-50 border border-yellow-200 rounded-lg flex items-start">
            <AlertCircle className="w-5 h-5 text-yellow-600 mr-2 flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-sm text-yellow-800">Gagal memuat jadwal PT.</p>
              <p className="text-xs text-yellow-600 mt-1">Error: {error.message}</p>
            </div>
          </div>
        )}
        
        {isLoading ? (
          <div className="col-span-full text-center py-12 text-gray-500">
            Loading...
          </div>
        ) : sessions?.length === 0 ? (
          <div className="col-span-full text-center py-12 text-gray-500">
            No PT sessions scheduled for this date
          </div>
        ) : (
          sessions?.map((session) => (
            <div key={session.id} className="card hover:shadow-lg transition-shadow">
              <div className="flex justify-between items-start mb-4">
                <div className="flex-1">
                  <div className="flex items-center mb-2">
                    <User className="w-5 h-5 text-gray-400 mr-2" />
                    <h3 className="text-lg font-bold text-gray-900">{session.trainer?.fullName}</h3>
                  </div>
                  <p className="text-sm text-gray-600">{session.trainer?.specialization}</p>
                </div>
                {isAdmin && (
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleEdit(session)}
                      className="text-primary-600 hover:text-primary-900"
                      title="Edit Session"
                    >
                      <Edit className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleDelete(session)}
                      className="text-red-600 hover:text-red-900"
                      title="Delete Session"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                )}
              </div>

              <div className="space-y-2 mb-4">
                <div className="flex items-center text-sm text-gray-600">
                  <Clock className="w-4 h-4 mr-2" />
                  {session.startTime} - {session.endTime}
                </div>
              </div>

              <div className="pt-4 border-t border-gray-200">
                <span className={`px-2 py-1 text-xs font-semibold rounded-full ${
                  session.status === 'booked'
                    ? 'bg-red-100 text-red-800'
                    : 'bg-green-100 text-green-800'
                }`}>
                  {session.status === 'booked' ? 'Booked' : 'Available'}
                </span>
              </div>

              <button 
                onClick={() => handleBookPT({ scheduleId: session.id, trainerId: session.trainer?.id })}
                className="btn btn-primary w-full mt-4"
                disabled={session.status === 'booked'}
              >
                {session.status === 'booked' ? 'Booked' : 'Book Now'}
              </button>
            </div>
          ))
        )}
      </div>

      {/* PT Session Form Modal */}
      <PTSessionForm
        key={selectedSession?.id || 'new'}
        isOpen={showForm}
        onClose={() => {
          setShowForm(false)
          setSelectedSession(null)
        }}
        onSubmit={handleSubmit}
        session={selectedSession}
        trainers={trainers}
        packages={packages}
      />

      {/* Delete Confirmation */}
      {isAdmin && (
        <ConfirmDialog
          isOpen={showDeleteDialog}
          onClose={() => {
            setShowDeleteDialog(false)
            setSessionToDelete(null)
          }}
          onConfirm={confirmDelete}
          title="Delete PT Session"
          message={`Are you sure you want to delete this PT session with ${sessionToDelete?.trainer?.fullName}? This action cannot be undone.`}
        />
      )}
    </div>
  )
}

export default PTSchedule
