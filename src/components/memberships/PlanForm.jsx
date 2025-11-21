import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import Modal from '../common/Modal'
import toast from 'react-hot-toast'
import { membershipService } from '../../services/membershipService'

function getInitialFormData(plan) {
  if (plan) {
    return {
      tier_id: plan.tier_id || '',
      name: plan.name || '',
      description: plan.description || '',
      price: plan.price || '',
      duration_months: plan.duration_months || '',
      freeze_days_allowed: plan.freeze_days_allowed || 0,
      features: plan.features || []
    }
  }
  return {
    tier_id: '',
    name: '',
    description: '',
    price: '',
    duration_months: '',
    freeze_days_allowed: 0,
    features: []
  }
}

export default function PlanForm({ isOpen, onClose, onSubmit, plan }) {
  const [formData, setFormData] = useState(() => getInitialFormData(plan))
  const [featureInput, setFeatureInput] = useState('')

  // Fetch tiers for dropdown
  const { data: tiers } = useQuery({
    queryKey: ['membership-tiers'],
    queryFn: async () => {
      const response = await membershipService.getTiers()
      return response.data || []
    },
  })

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const addFeature = () => {
    if (featureInput.trim()) {
      setFormData(prev => ({
        ...prev,
        features: [...prev.features, featureInput.trim()]
      }))
      setFeatureInput('')
    }
  }

  const removeFeature = (index) => {
    setFormData(prev => ({
      ...prev,
      features: prev.features.filter((_, i) => i !== index)
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!formData.tier_id || !formData.name || !formData.price || !formData.duration_months) {
      toast.error('Please fill all required fields')
      return
    }

    try {
      await onSubmit(formData)
      onClose()
    } catch (error) {
      console.error('Form submit error:', error)
    }
  }

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={plan ? 'Edit Plan' : 'Create Plan'} size="md">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Membership Tier <span className="text-red-500">*</span>
          </label>
          <select
            name="tier_id"
            value={formData.tier_id}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
            required
          >
            <option value="">Select Tier</option>
            {tiers?.sort((a, b) => a.level - b.level).map((tier) => (
              <option key={tier.id} value={tier.id}>
                {tier.name} (Level {tier.level})
              </option>
            ))}
          </select>
          <p className="text-xs text-gray-500 mt-1">Choose tier: Silver, Gold, or Platinum</p>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Plan Name <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="e.g., Silver 1 Month, Gold 3 Months"
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Description
          </label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Plan description..."
            rows="3"
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Price (Rp) <span className="text-red-500">*</span>
            </label>
            <input
              type="number"
              name="price"
              value={formData.price}
              onChange={handleChange}
              placeholder="e.g., 500000"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Duration (months) <span className="text-red-500">*</span>
            </label>
            <input
              type="number"
              name="duration_months"
              value={formData.duration_months}
              onChange={handleChange}
              placeholder="e.g., 1, 3, 6, 12"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
              required
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Freeze Days Allowed
          </label>
          <input
            type="number"
            name="freeze_days_allowed"
            value={formData.freeze_days_allowed}
            onChange={handleChange}
            placeholder="e.g., 7, 14, 30"
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
          />
          <p className="text-xs text-gray-500 mt-1">Number of days member can freeze membership</p>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Features
          </label>
          <div className="flex gap-2 mb-2">
            <input
              type="text"
              value={featureInput}
              onChange={(e) => setFeatureInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addFeature())}
              placeholder="Add a feature..."
              className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
            <button
              type="button"
              onClick={addFeature}
              className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700"
            >
              Add
            </button>
          </div>
          <div className="space-y-2">
            {formData.features.map((feature, index) => (
              <div key={index} className="flex items-center justify-between bg-gray-50 px-3 py-2 rounded">
                <span className="text-sm text-gray-700">{feature}</span>
                <button
                  type="button"
                  onClick={() => removeFeature(index)}
                  className="text-red-600 hover:text-red-700 text-sm"
                >
                  Remove
                </button>
              </div>
            ))}
          </div>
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
            {plan ? 'Update' : 'Create'} Plan
          </button>
        </div>
      </form>
    </Modal>
  )
}
