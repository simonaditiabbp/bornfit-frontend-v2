import { useState } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { Search, Plus, Edit, Trash2, AlertCircle, Pause, Play, ArrowRightLeft } from 'lucide-react'
import { membershipService } from '../../services/membershipService'
import { format } from 'date-fns'
import toast from 'react-hot-toast'
import MembershipForm from '../../components/memberships/MembershipForm'
import ConfirmDialog from '../../components/common/ConfirmDialog'

const MembershipList = () => {
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('all')
  const [showForm, setShowForm] = useState(false)
  const [selectedMembership, setSelectedMembership] = useState(null)
  const [showDeleteDialog, setShowDeleteDialog] = useState(false)
  const [membershipToDelete, setMembershipToDelete] = useState(null)
  const queryClient = useQueryClient()

  const { data: memberships, isLoading, error } = useQuery({
    queryKey: ['memberships', search, filter],
    queryFn: async () => {
      const params = {}
      if (search) params.search = search
      if (filter !== 'all') params.status = filter
      
      const response = await membershipService.getMemberships(params)
      console.log('📦 Memberships Response:', response)
      console.log('📦 Memberships Data:', response.data)
      
      // Transform snake_case to camelCase
      // Backend returns flat structure with user_name, email, plan_name (not nested objects)
      const transformedData = (response.data || []).map(membership => ({
        id: membership.id,
        userId: membership.user_id,
        planId: membership.plan_id,
        startDate: membership.start_date,
        endDate: membership.end_date,
        expiryDate: membership.expiry_date,
        status: membership.status,
        paymentStatus: membership.payment_status,
        amount: membership.amount,
        freezeStartDate: membership.freeze_start_date,
        freezeEndDate: membership.freeze_end_date,
        freezeDaysUsed: membership.freeze_days_used,
        freezeDaysAllowed: membership.freeze_days_allowed,
        createdAt: membership.created_at,
        // Map flat structure to nested for frontend compatibility
        user: {
          id: membership.user_id,
          fullName: membership.user_name,
          email: membership.email,
          barcode: membership.barcode
        },
        plan: {
          id: membership.plan_id,
          name: membership.plan_name,
          tierName: membership.tier_name
        }
      }))
      
      console.log('✅ Transformed Memberships:', transformedData)
      return transformedData
    },
  })

  const { data: plans = [] } = useQuery({
    queryKey: ['plans'],
    queryFn: async () => {
      const response = await membershipService.getPlans()
      console.log('📦 Plans Response:', response)
      
      // Transform snake_case to camelCase
      const transformedPlans = (response.data || []).map(plan => ({
        id: plan.id,
        tierId: plan.tier_id,
        name: plan.name,
        durationMonths: plan.duration_months,
        price: parseFloat(plan.price),
        freezeDaysAllowed: plan.freeze_days_allowed,
        description: plan.description,
        isActive: plan.is_active,
        tierName: plan.tier_name,
        level: plan.level
      }))
      
      return transformedPlans
    },
  })

  const createMutation = useMutation({
    mutationFn: membershipService.createMembership,
    onSuccess: () => {
      queryClient.invalidateQueries(['memberships'])
      toast.success('Membership created successfully!')
      setShowForm(false)
    },
    onError: (error) => {
      toast.error(error.response?.data?.message || 'Failed to create membership')
    },
  })

  const updateMutation = useMutation({
    mutationFn: ({ id, data }) => membershipService.updateMembership(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries(['memberships'])
      toast.success('Membership updated successfully!')
      setShowForm(false)
      setSelectedMembership(null)
    },
    onError: (error) => {
      toast.error(error.response?.data?.message || 'Failed to update membership')
    },
  })

  const deleteMutation = useMutation({
    mutationFn: membershipService.deleteMembership,
    onSuccess: () => {
      queryClient.invalidateQueries(['memberships'])
      toast.success('Membership deleted successfully!')
      setShowDeleteDialog(false)
      setMembershipToDelete(null)
    },
    onError: (error) => {
      toast.error(error.response?.data?.message || 'Failed to delete membership')
    },
  })

  const freezeMutation = useMutation({
    mutationFn: membershipService.freezeMembership,
    onSuccess: () => {
      queryClient.invalidateQueries(['memberships'])
      toast.success('Membership frozen successfully!')
    },
    onError: (error) => {
      toast.error(error.response?.data?.message || 'Failed to freeze membership')
    },
  })

  const unfreezeMutation = useMutation({
    mutationFn: membershipService.unfreezeMembership,
    onSuccess: () => {
      queryClient.invalidateQueries(['memberships'])
      toast.success('Membership unfrozen successfully!')
    },
    onError: (error) => {
      toast.error(error.response?.data?.message || 'Failed to unfreeze membership')
    },
  })

  const handleCreate = () => {
    setSelectedMembership(null)
    setShowForm(true)
  }

  const handleEdit = (membership) => {
    setSelectedMembership(membership)
    setShowForm(true)
  }

  const handleDelete = (membership) => {
    setMembershipToDelete(membership)
    setShowDeleteDialog(true)
  }

  const confirmDelete = () => {
    if (membershipToDelete) {
      deleteMutation.mutate(membershipToDelete.id)
    }
  }

  const handleFreeze = (membershipId) => {
    freezeMutation.mutate(membershipId)
  }

  const handleUnfreeze = (membershipId) => {
    unfreezeMutation.mutate(membershipId)
  }

  const handleSubmit = async (formData) => {
    if (selectedMembership) {
      updateMutation.mutate({ id: selectedMembership.id, data: formData })
    } else {
      createMutation.mutate(formData)
    }
  }

  const getStatusBadge = (status) => {
    const badges = {
      active: 'bg-green-100 text-green-800',
      expired: 'bg-red-100 text-red-800',
      frozen: 'bg-blue-100 text-blue-800',
    }
    return badges[status] || 'bg-gray-100 text-gray-800'
  }

  return (
    <div>
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Memberships</h1>
          <p className="text-gray-600 mt-1">Kelola membership member</p>
        </div>
        <button onClick={handleCreate} className="btn btn-primary flex items-center">
          <Plus className="w-5 h-5 mr-2" />
          Add Membership
        </button>
      </div>

      {/* Filters */}
      <div className="card mb-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search by name or email..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="input pl-10"
            />
          </div>

          {/* Status Filter */}
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="input"
          >
            <option value="all">All Status</option>
            <option value="active">Active</option>
            <option value="expired">Expired</option>
            <option value="frozen">Frozen</option>
          </select>
        </div>
      </div>

      {/* Table */}
      <div className="card overflow-hidden">
        {error && (
          <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg mb-4 flex items-start">
            <AlertCircle className="w-5 h-5 text-yellow-600 mr-2 flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-sm text-yellow-800">Gagal memuat data membership.</p>
              <p className="text-xs text-yellow-600 mt-1">Error: {error.message}</p>
            </div>
          </div>
        )}
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Member
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Plan
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Start Date
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  End Date
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {isLoading ? (
                <tr>
                  <td colSpan="6" className="px-6 py-4 text-center text-gray-500">
                    Loading...
                  </td>
                </tr>
              ) : memberships?.length === 0 ? (
                <tr>
                  <td colSpan="6" className="px-6 py-4 text-center text-gray-500">
                    No memberships found
                  </td>
                </tr>
              ) : (
                memberships?.map((membership) => (
                  <tr key={membership.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div>
                        <div className="text-sm font-medium text-gray-900">
                          {membership.user?.fullName}
                        </div>
                        <div className="text-sm text-gray-500">
                          {membership.user?.email}
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{membership.plan?.name}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-2 py-1 text-xs font-semibold rounded-full ${getStatusBadge(membership.status)}`}>
                        {membership.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {membership.startDate ? format(new Date(membership.startDate), 'dd MMM yyyy') : '-'}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {membership.endDate ? format(new Date(membership.endDate), 'dd MMM yyyy') : '-'}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => handleEdit(membership)}
                          className="text-primary-600 hover:text-primary-900"
                          title="Edit"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        {membership.status === 'active' && (
                          <button
                            onClick={() => handleFreeze(membership.id)}
                            className="text-blue-600 hover:text-blue-900"
                            title="Freeze"
                          >
                            <Pause className="w-4 h-4" />
                          </button>
                        )}
                        {membership.status === 'frozen' && (
                          <button
                            onClick={() => handleUnfreeze(membership.id)}
                            className="text-green-600 hover:text-green-900"
                            title="Unfreeze"
                          >
                            <Play className="w-4 h-4" />
                          </button>
                        )}
                        <button
                          onClick={() => handleDelete(membership)}
                          className="text-red-600 hover:text-red-900"
                          title="Delete"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Form Modal */}
      <MembershipForm
        key={selectedMembership?.id || 'new'}
        isOpen={showForm}
        onClose={() => {
          setShowForm(false)
          setSelectedMembership(null)
        }}
        onSubmit={handleSubmit}
        membership={selectedMembership}
        plans={plans}
      />

      {/* Delete Confirmation */}
      <ConfirmDialog
        isOpen={showDeleteDialog}
        onClose={() => {
          setShowDeleteDialog(false)
          setMembershipToDelete(null)
        }}
        onConfirm={confirmDelete}
        title="Delete Membership"
        message={`Are you sure you want to delete membership for ${membershipToDelete?.user?.fullName}? This action cannot be undone.`}
      />
    </div>
  )
}

export default MembershipList
