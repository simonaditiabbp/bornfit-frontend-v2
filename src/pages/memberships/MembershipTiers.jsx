import { useState } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { Plus, Edit, Trash2, AlertCircle, Award } from 'lucide-react'
import { membershipService } from '../../services/membershipService'
import toast from 'react-hot-toast'
import Modal from '../../components/common/Modal'
import ConfirmDialog from '../../components/common/ConfirmDialog'

const TierForm = ({ isOpen, onClose, onSubmit, tier }) => {
  const [formData, setFormData] = useState({
    name: tier?.name || '',
    level: tier?.level || '',
    description: tier?.description || ''
  })

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!formData.name || !formData.level) {
      toast.error('Please fill all required fields')
      return
    }
    await onSubmit(formData)
  }

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={tier ? 'Edit Tier' : 'Create Tier'} size="md">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Tier Name <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="e.g., Silver, Gold, Platinum"
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Level <span className="text-red-500">*</span>
          </label>
          <input
            type="number"
            name="level"
            value={formData.level}
            onChange={handleChange}
            placeholder="e.g., 1 for Silver, 2 for Gold, 3 for Platinum"
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
            required
          />
          <p className="text-xs text-gray-500 mt-1">Lower number = lower tier</p>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Description
          </label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Tier description..."
            rows="3"
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
          />
        </div>

        <div className="flex justify-end gap-3 pt-4">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700"
          >
            {tier ? 'Update' : 'Create'} Tier
          </button>
        </div>
      </form>
    </Modal>
  )
}

const MembershipTiers = () => {
  const [showForm, setShowForm] = useState(false)
  const [selectedTier, setSelectedTier] = useState(null)
  const [showDeleteDialog, setShowDeleteDialog] = useState(false)
  const [tierToDelete, setTierToDelete] = useState(null)
  const queryClient = useQueryClient()

//   const { data: tiers, isLoading, error } = useQuery({
//     queryKey: ['membership-tiers'],
//     queryFn: async () => {
//       const response = await membershipService.getTiers()
//       console.log('Fetched tiers:', response)
//       return response.data || []
//     },
//   })

  const { data: tiers, isLoading, error } = useQuery({
    queryKey: ['membership-tiers'],
    queryFn: async () => {
        try {
        const response = await membershipService.getTiers();
        console.log('Fetched tiers:', response);
        return response.data || [];
        } catch (error) {
        console.error('Error fetching tiers:', error);
        throw error;  // Re-throw the error so React Query can handle it
        }
    },
    });


  const createMutation = useMutation({
    mutationFn: membershipService.createTier,
    onSuccess: () => {
      queryClient.invalidateQueries(['membership-tiers'])
      toast.success('Tier created successfully!')
      setShowForm(false)
    },
    onError: (error) => {
      toast.error(error.response?.data?.message || 'Failed to create tier')
    },
  })

  const updateMutation = useMutation({
    mutationFn: ({ id, data }) => membershipService.updateTier(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries(['membership-tiers'])
      toast.success('Tier updated successfully!')
      setShowForm(false)
      setSelectedTier(null)
    },
    onError: (error) => {
      toast.error(error.response?.data?.message || 'Failed to update tier')
    },
  })

  const deleteMutation = useMutation({
    mutationFn: membershipService.deleteTier,
    onSuccess: () => {
      queryClient.invalidateQueries(['membership-tiers'])
      toast.success('Tier deleted successfully!')
      setShowDeleteDialog(false)
      setTierToDelete(null)
    },
    onError: (error) => {
      toast.error(error.response?.data?.message || 'Failed to delete tier. May have associated plans.')
    },
  })

  const handleCreate = () => {
    setSelectedTier(null)
    setShowForm(true)
  }

  const handleEdit = (tier) => {
    setSelectedTier(tier)
    setShowForm(true)
  }

  const handleDelete = (tier) => {
    setTierToDelete(tier)
    setShowDeleteDialog(true)
  }

  const confirmDelete = () => {
    if (tierToDelete) {
      deleteMutation.mutate(tierToDelete.id)
    }
  }

  const handleSubmit = async (formData) => {
    if (selectedTier) {
      updateMutation.mutate({ id: selectedTier.id, data: formData })
    } else {
      createMutation.mutate(formData)
    }
  }

  const getTierBadge = (level) => {
    if (level === 1) return 'bg-gray-100 text-gray-800 border-gray-300'
    if (level === 2) return 'bg-yellow-100 text-yellow-800 border-yellow-300'
    if (level === 3) return 'bg-purple-100 text-purple-800 border-purple-300'
    return 'bg-blue-100 text-blue-800 border-blue-300'
  }

  return (
    <div>
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Membership Tiers</h1>
          <p className="text-gray-600 mt-1">Manage membership tier levels (Silver, Gold, Platinum)</p>
        </div>
        <button onClick={handleCreate} className="btn btn-primary flex items-center">
          <Plus className="w-5 h-5 mr-2" />
          Add Tier
        </button>
      </div>

      {/* Info Alert */}
      <div className="card mb-6 bg-blue-50 border border-blue-200">
        <div className="flex items-start">
          <AlertCircle className="w-5 h-5 text-blue-600 mr-2 flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-medium text-blue-800">Setup Tiers First!</p>
            <p className="text-xs text-blue-600 mt-1">
              Tiers are required before creating Membership Plans. Create tiers like Silver (Level 1), Gold (Level 2), Platinum (Level 3).
            </p>
          </div>
        </div>
      </div>

      {/* Error Display */}
      {error && (
        <div className="card mb-6 bg-yellow-50 border border-yellow-200">
          <div className="flex items-start">
            <AlertCircle className="w-5 h-5 text-yellow-600 mr-2 flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-sm text-yellow-800">Failed to load tiers.</p>
              <p className="text-xs text-yellow-600 mt-1">Error: {error.message}</p>
            </div>
          </div>
        </div>
      )}

      {/* Tiers Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {isLoading ? (
          <div className="col-span-full text-center py-12 text-gray-500">
            Loading tiers...
          </div>
        ) : tiers?.length === 0 ? (
          <div className="col-span-full text-center py-12 text-gray-500">
            <Award className="w-12 h-12 mx-auto mb-3 text-gray-400" />
            <p className="text-lg font-medium">No tiers found</p>
            <p className="text-sm mt-1">Create your first membership tier to get started</p>
          </div>
        ) : (
          tiers?.sort((a, b) => a.level - b.level).map((tier) => (
            <div key={tier.id} className={`card border-2 ${getTierBadge(tier.level)} hover:shadow-lg transition-shadow`}>
              <div className="flex justify-between items-start mb-4">
                <div className="flex items-center">
                  <Award className="w-6 h-6 mr-2 text-gray-600" />
                  <h3 className="text-xl font-bold text-gray-900">{tier.name}</h3>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => handleEdit(tier)}
                    className="text-primary-600 hover:text-primary-900"
                    title="Edit Tier"
                  >
                    <Edit className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleDelete(tier)}
                    className="text-red-600 hover:text-red-900"
                    title="Delete Tier"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="space-y-2 mb-4">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Level:</span>
                  <span className="font-semibold text-gray-900">{tier.level}</span>
                </div>
              </div>

              {tier.description && (
                <div className="pt-3 border-t border-gray-200">
                  <p className="text-sm text-gray-600">{tier.description}</p>
                </div>
              )}
            </div>
          ))
        )}
      </div>

      {/* Form Modal */}
      <TierForm
        key={selectedTier?.id || 'new'}
        isOpen={showForm}
        onClose={() => {
          setShowForm(false)
          setSelectedTier(null)
        }}
        onSubmit={handleSubmit}
        tier={selectedTier}
      />

      {/* Delete Confirmation */}
      <ConfirmDialog
        isOpen={showDeleteDialog}
        onClose={() => {
          setShowDeleteDialog(false)
          setTierToDelete(null)
        }}
        onConfirm={confirmDelete}
        title="Delete Tier"
        message={`Are you sure you want to delete the "${tierToDelete?.name}" tier? You cannot delete a tier that has associated plans.`}
      />
    </div>
  )
}

export default MembershipTiers
