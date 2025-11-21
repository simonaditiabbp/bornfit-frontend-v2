import { useState } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { Plus, Edit, Trash2, AlertCircle } from 'lucide-react'
import { membershipService } from '../../services/membershipService'
import toast from 'react-hot-toast'
import PlanForm from '../../components/memberships/PlanForm'
import ConfirmDialog from '../../components/common/ConfirmDialog'

const MembershipPlans = () => {
  const [showForm, setShowForm] = useState(false)
  const [selectedPlan, setSelectedPlan] = useState(null)
  const [showDeleteDialog, setShowDeleteDialog] = useState(false)
  const [planToDelete, setPlanToDelete] = useState(null)
  const queryClient = useQueryClient()

  const { data: plans, isLoading, error } = useQuery({
    queryKey: ['membership-plans'],
    queryFn: async () => {
      const response = await membershipService.getPlans()
      return response.data || []
    },
  })

  const createMutation = useMutation({
    mutationFn: membershipService.createPlan,
    onSuccess: () => {
      queryClient.invalidateQueries(['membership-plans'])
      toast.success('Plan created successfully!')
      setShowForm(false)
    },
    onError: (error) => {
      toast.error(error.response?.data?.message || 'Failed to create plan')
    },
  })

  const updateMutation = useMutation({
    mutationFn: ({ id, data }) => membershipService.updatePlan(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries(['membership-plans'])
      toast.success('Plan updated successfully!')
      setShowForm(false)
      setSelectedPlan(null)
    },
    onError: (error) => {
      toast.error(error.response?.data?.message || 'Failed to update plan')
    },
  })

  const deleteMutation = useMutation({
    mutationFn: membershipService.deletePlan,
    onSuccess: () => {
      queryClient.invalidateQueries(['membership-plans'])
      toast.success('Plan deleted successfully!')
      setShowDeleteDialog(false)
      setPlanToDelete(null)
    },
    onError: (error) => {
      toast.error(error.response?.data?.message || 'Failed to delete plan')
    },
  })

  const handleCreate = () => {
    setSelectedPlan(null)
    setShowForm(true)
  }

  const handleEdit = (plan) => {
    setSelectedPlan(plan)
    setShowForm(true)
  }

  const handleDelete = (plan) => {
    setPlanToDelete(plan)
    setShowDeleteDialog(true)
  }

  const confirmDelete = () => {
    if (planToDelete) {
      deleteMutation.mutate(planToDelete.id)
    }
  }

  const handleSubmit = async (formData) => {
    if (selectedPlan) {
      updateMutation.mutate({ id: selectedPlan.id, data: formData })
    } else {
      createMutation.mutate(formData)
    }
  }

  return (
    <div>
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Membership Plans</h1>
          <p className="text-gray-600 mt-1">Kelola paket membership</p>
        </div>
        <button onClick={handleCreate} className="btn btn-primary flex items-center">
          <Plus className="w-5 h-5 mr-2" />
          Add Plan
        </button>
      </div>

      {/* Plans Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {error && (
          <div className="col-span-full p-4 bg-yellow-50 border border-yellow-200 rounded-lg flex items-start">
            <AlertCircle className="w-5 h-5 text-yellow-600 mr-2 flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-sm text-yellow-800">Gagal memuat membership plans.</p>
              <p className="text-xs text-yellow-600 mt-1">Error: {error.message}</p>
            </div>
          </div>
        )}
        
        {isLoading ? (
          <div className="col-span-full text-center py-12 text-gray-500">
            Loading...
          </div>
        ) : plans?.length === 0 ? (
          <div className="col-span-full text-center py-12 text-gray-500">
            No plans found
          </div>
        ) : (
          plans?.map((plan) => (
            <div key={plan.id} className="card hover:shadow-lg transition-shadow">
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-xl font-bold text-gray-900">{plan.name}</h3>
                <div className="flex space-x-2">
                  <button
                    onClick={() => handleEdit(plan)}
                    className="text-primary-600 hover:text-primary-900"
                    title="Edit Plan"
                  >
                    <Edit className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleDelete(plan)}
                    className="text-red-600 hover:text-red-900"
                    title="Delete Plan"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="mb-4">
                <div className="text-3xl font-bold text-gray-900">
                  Rp {plan.price?.toLocaleString('id-ID')}
                </div>
                <div className="text-sm text-gray-600">
                  per {plan.durationType}
                </div>
              </div>

              <div className="space-y-2 mb-6">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Duration:</span>
                  <span className="font-medium">{plan.duration} {plan.durationType}</span>
                </div>
                {plan.classLimit && (
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Class Limit:</span>
                    <span className="font-medium">{plan.classLimit} classes</span>
                  </div>
                )}
                {plan.ptSessionLimit && (
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">PT Sessions:</span>
                    <span className="font-medium">{plan.ptSessionLimit} sessions</span>
                  </div>
                )}
              </div>

              <div className="pt-4 border-t border-gray-200">
                <p className="text-sm text-gray-600">{plan.description}</p>
              </div>

              <button className="btn btn-primary w-full mt-4">
                Select Plan
              </button>
            </div>
          ))
        )}
      </div>

      {/* Form Modal */}
      <PlanForm
        key={selectedPlan?.id || 'new'}
        isOpen={showForm}
        onClose={() => {
          setShowForm(false)
          setSelectedPlan(null)
        }}
        onSubmit={handleSubmit}
        plan={selectedPlan}
      />

      {/* Delete Confirmation */}
      <ConfirmDialog
        isOpen={showDeleteDialog}
        onClose={() => {
          setShowDeleteDialog(false)
          setPlanToDelete(null)
        }}
        onConfirm={confirmDelete}
        title="Delete Plan"
        message={`Are you sure you want to delete the "${planToDelete?.name}" plan? This action cannot be undone.`}
      />
    </div>
  )
}

export default MembershipPlans
