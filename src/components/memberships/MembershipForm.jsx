import { useState } from 'react'
import Modal from '../common/Modal'
import toast from 'react-hot-toast'

function getInitialFormData(membership) {
  if (membership) {
    return {
      userId: membership.userId || '',
      planId: membership.planId || '',
      startDate: membership.startDate?.split('T')[0] || '',
      endDate: membership.endDate?.split('T')[0] || '',
      status: membership.status || 'active',
      paymentStatus: membership.paymentStatus || 'paid',
      amount: membership.amount || ''
    }
  }
  return {
    userId: '',
    planId: '',
    startDate: new Date().toISOString().split('T')[0],
    endDate: '',
    status: 'active',
    paymentStatus: 'paid',
    amount: ''
  }
}

export default function MembershipForm({ isOpen, onClose, onSubmit, membership, plans = [] }) {
  const [formData, setFormData] = useState(() => getInitialFormData(membership))

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))

    // Auto-fill amount when plan is selected
    if (name === 'planId' && value) {
      const selectedPlan = plans.find(p => p.id === parseInt(value))
      if (selectedPlan) {
        setFormData(prev => ({ ...prev, amount: selectedPlan.price }))
      }
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!formData.userId || !formData.planId || !formData.startDate) {
      toast.error('Please fill all required fields')
      return
    }

    try {
      // Convert camelCase to snake_case for backend
      // Only send fields accepted by backend (not end_date, status, payment_status, amount)
      const payload = {
        user_id: parseInt(formData.userId),
        plan_id: parseInt(formData.planId),
        start_date: formData.startDate
      }
      
      await onSubmit(payload)
      onClose()
    } catch (error) {
      console.error('Form submit error:', error)
    }
  }

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={membership ? 'Edit Membership' : 'Create Membership'} size="md">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            User ID <span className="text-red-500">*</span>
          </label>
          <input
            type="number"
            name="userId"
            value={formData.userId}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
            required
            disabled={!!membership}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Membership Plan <span className="text-red-500">*</span>
          </label>
          <select
            name="planId"
            value={formData.planId}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
            required
          >
            <option value="">Select Plan</option>
            {plans.map(plan => (
              <option key={plan.id} value={plan.id}>
                {plan.name} - Rp {plan.price?.toLocaleString()} / {plan.durationMonths} month(s)
              </option>
            ))}
          </select>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Start Date <span className="text-red-500">*</span>
            </label>
            <input
              type="date"
              name="startDate"
              value={formData.startDate}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              End Date <span className="text-red-500">*</span>
            </label>
            <input
              type="date"
              name="endDate"
              value={formData.endDate}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
              required
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Status
            </label>
            <select
              name="status"
              value={formData.status}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
            >
              <option value="active">Active</option>
              <option value="expired">Expired</option>
              <option value="frozen">Frozen</option>
              <option value="cancelled">Cancelled</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Payment Status
            </label>
            <select
              name="paymentStatus"
              value={formData.paymentStatus}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
            >
              <option value="paid">Paid</option>
              <option value="pending">Pending</option>
              <option value="failed">Failed</option>
            </select>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Amount (Rp) <span className="text-red-500">*</span>
          </label>
          <input
            type="number"
            name="amount"
            value={formData.amount}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
            required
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
            {membership ? 'Update' : 'Create'} Membership
          </button>
        </div>
      </form>
    </Modal>
  )
}
