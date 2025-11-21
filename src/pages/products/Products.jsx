import { useState } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { Search, Plus, Edit, Trash2, AlertCircle, Package, TrendingDown } from 'lucide-react'
import { productService } from '../../services/orderService'
import toast from 'react-hot-toast'
import ProductForm from '../../components/products/ProductForm'
import ConfirmDialog from '../../components/common/ConfirmDialog'

const Products = () => {
  const [search, setSearch] = useState('')
  const [categoryFilter, setCategoryFilter] = useState('all')
  const [showForm, setShowForm] = useState(false)
  const [selectedProduct, setSelectedProduct] = useState(null)
  const [showDeleteDialog, setShowDeleteDialog] = useState(false)
  const [productToDelete, setProductToDelete] = useState(null)
  const queryClient = useQueryClient()

  const { data: products, isLoading, error } = useQuery({
    queryKey: ['products', search, categoryFilter],
    queryFn: async () => {
      const params = {}
      if (search) params.search = search
      if (categoryFilter !== 'all') params.categoryId = categoryFilter
      const response = await productService.getProducts(params)
      return response.data || []
    },
  })

  const { data: categories = [] } = useQuery({
    queryKey: ['product-categories'],
    queryFn: async () => {
      const response = await productService.getCategories()
      return response.data || []
    },
  })

  const { data: lowStock = [] } = useQuery({
    queryKey: ['low-stock-products'],
    queryFn: async () => {
      const response = await productService.getLowStock()
      return response.data || []
    },
  })

  const createMutation = useMutation({
    mutationFn: productService.createProduct,
    onSuccess: () => {
      queryClient.invalidateQueries(['products'])
      queryClient.invalidateQueries(['low-stock-products'])
      toast.success('Product created successfully!')
      setShowForm(false)
    },
    onError: (error) => {
      toast.error(error.response?.data?.message || 'Failed to create product')
    },
  })

  const updateMutation = useMutation({
    mutationFn: ({ id, data }) => productService.updateProduct(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries(['products'])
      queryClient.invalidateQueries(['low-stock-products'])
      toast.success('Product updated successfully!')
      setShowForm(false)
      setSelectedProduct(null)
    },
    onError: (error) => {
      toast.error(error.response?.data?.message || 'Failed to update product')
    },
  })

  const deleteMutation = useMutation({
    mutationFn: productService.deleteProduct,
    onSuccess: () => {
      queryClient.invalidateQueries(['products'])
      queryClient.invalidateQueries(['low-stock-products'])
      toast.success('Product deleted successfully!')
      setShowDeleteDialog(false)
      setProductToDelete(null)
    },
    onError: (error) => {
      toast.error(error.response?.data?.message || 'Failed to delete product')
    },
  })

  const handleCreate = () => {
    setSelectedProduct(null)
    setShowForm(true)
  }

  const handleEdit = (product) => {
    setSelectedProduct(product)
    setShowForm(true)
  }

  const handleDelete = (product) => {
    setProductToDelete(product)
    setShowDeleteDialog(true)
  }

  const confirmDelete = () => {
    if (productToDelete) {
      deleteMutation.mutate(productToDelete.id)
    }
  }

  const handleSubmit = async (formData) => {
    if (selectedProduct) {
      updateMutation.mutate({ id: selectedProduct.id, data: formData })
    } else {
      createMutation.mutate(formData)
    }
  }

  const getStockBadge = (product) => {
    if (product.stock <= 0) {
      return 'bg-red-100 text-red-800'
    } else if (product.stock <= product.minStock) {
      return 'bg-yellow-100 text-yellow-800'
    }
    return 'bg-green-100 text-green-800'
  }

  return (
    <div>
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Products</h1>
          <p className="text-gray-600 mt-1">Manage merchandise & inventory</p>
        </div>
        <button onClick={handleCreate} className="btn btn-primary flex items-center">
          <Plus className="w-5 h-5 mr-2" />
          Add Product
        </button>
      </div>

      {/* Low Stock Alert */}
      {lowStock.length > 0 && (
        <div className="card mb-6 bg-yellow-50 border border-yellow-200">
          <div className="flex items-start">
            <TrendingDown className="w-5 h-5 text-yellow-600 mr-2 flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-medium text-yellow-800">
                {lowStock.length} product(s) running low on stock
              </p>
              <p className="text-xs text-yellow-600 mt-1">
                {lowStock.map(p => p.name).join(', ')}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Filters */}
      <div className="card mb-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="input pl-10"
            />
          </div>

          {/* Category Filter */}
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="input"
          >
            <option value="all">All Categories</option>
            {categories.map(cat => (
              <option key={cat.id} value={cat.id}>{cat.name}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Error Display */}
      {error && (
        <div className="card mb-6 bg-yellow-50 border border-yellow-200">
          <div className="flex items-start">
            <AlertCircle className="w-5 h-5 text-yellow-600 mr-2 flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-sm text-yellow-800">Failed to load products.</p>
              <p className="text-xs text-yellow-600 mt-1">Error: {error.message}</p>
            </div>
          </div>
        </div>
      )}

      {/* Products Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {isLoading ? (
          <div className="col-span-full text-center py-12 text-gray-500">
            Loading products...
          </div>
        ) : products?.length === 0 ? (
          <div className="col-span-full text-center py-12 text-gray-500">
            <Package className="w-12 h-12 mx-auto mb-3 text-gray-400" />
            <p className="text-lg font-medium">No products found</p>
            <p className="text-sm mt-1">Add your first product to get started</p>
          </div>
        ) : (
          products?.map((product) => (
            <div key={product.id} className="card hover:shadow-md transition-shadow">
              <div className="flex justify-between items-start mb-4">
                <div className="flex-1">
                  <h3 className="text-lg font-bold text-gray-900 mb-1">
                    {product.name}
                  </h3>
                  <p className="text-sm text-gray-600">{product.category?.name}</p>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => handleEdit(product)}
                    className="text-primary-600 hover:text-primary-900"
                    title="Edit Product"
                  >
                    <Edit className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleDelete(product)}
                    className="text-red-600 hover:text-red-900"
                    title="Delete Product"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {product.description && (
                <p className="text-sm text-gray-600 mb-4 line-clamp-2">
                  {product.description}
                </p>
              )}

              <div className="space-y-2 mb-4">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Price:</span>
                  <span className="font-semibold text-gray-900">
                    Rp {product.price?.toLocaleString('id-ID')}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Stock:</span>
                  <span className={`px-2 py-0.5 text-xs font-semibold rounded-full ${getStockBadge(product)}`}>
                    {product.stock} units
                  </span>
                </div>
                {product.sku && (
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">SKU:</span>
                    <span className="text-gray-700">{product.sku}</span>
                  </div>
                )}
              </div>

              <div className="pt-3 border-t border-gray-200">
                <span className={`text-xs font-medium ${product.isActive ? 'text-green-600' : 'text-gray-400'}`}>
                  {product.isActive ? '● Active' : '○ Inactive'}
                </span>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Product Form Modal */}
      <ProductForm
        key={selectedProduct?.id || 'new'}
        isOpen={showForm}
        onClose={() => {
          setShowForm(false)
          setSelectedProduct(null)
        }}
        onSubmit={handleSubmit}
        product={selectedProduct}
        categories={categories}
      />

      {/* Delete Confirmation */}
      <ConfirmDialog
        isOpen={showDeleteDialog}
        onClose={() => {
          setShowDeleteDialog(false)
          setProductToDelete(null)
        }}
        onConfirm={confirmDelete}
        title="Delete Product"
        message={`Are you sure you want to delete "${productToDelete?.name}"? This action cannot be undone.`}
      />
    </div>
  )
}

export default Products
