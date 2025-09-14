import { useState, useEffect, useMemo } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { 
  Filter, 
  Grid, 
  List, 
  Star, 
  ChevronDown,
  X
} from 'lucide-react'
import { useProductStore, useCartStore, useUIStore } from '../store/store'

const Shop = () => {
  const [searchParams, setSearchParams] = useSearchParams()
  const [viewMode, setViewMode] = useState('grid')
  const [showFilters, setShowFilters] = useState(false)
  const [priceRange, setPriceRange] = useState([0, 2000])
  const [selectedSizes, setSelectedSizes] = useState([])
  const [selectedColors, setSelectedColors] = useState([])

  const { products } = useProductStore()
  const { addItem } = useCartStore()
  const { currentCategory, sortBy, setCategory, setSortBy } = useUIStore()

  // Get URL parameters
  const urlCategory = searchParams.get('category') || 'all'
  const urlSale = searchParams.get('sale') === 'true'

  // Update category from URL
  useEffect(() => {
    if (urlCategory !== currentCategory) {
      setCategory(urlCategory)
    }
  }, [urlCategory, currentCategory, setCategory])

  // Filter and sort products
  const filteredProducts = useMemo(() => {
    let filtered = [...products]

    // Filter by category
    if (currentCategory !== 'all') {
      filtered = filtered.filter(product => 
        product.category.toLowerCase() === currentCategory.toLowerCase()
      )
    }

    // Filter by sale if URL parameter is present
    if (urlSale) {
      filtered = filtered.filter(product => product.sale)
    }

    // Filter by price range
    filtered = filtered.filter(product => 
      product.price >= priceRange[0] && product.price <= priceRange[1]
    )

    // Filter by sizes
    if (selectedSizes.length > 0) {
      filtered = filtered.filter(product =>
        product.sizes.some(size => selectedSizes.includes(size))
      )
    }

    // Filter by colors
    if (selectedColors.length > 0) {
      filtered = filtered.filter(product =>
        product.colors.some(color => selectedColors.includes(color))
      )
    }

    // Sort products
    switch (sortBy) {
      case 'price-low':
        filtered.sort((a, b) => a.price - b.price)
        break
      case 'price-high':
        filtered.sort((a, b) => b.price - a.price)
        break
      case 'name':
        filtered.sort((a, b) => a.name.localeCompare(b.name))
        break
      case 'rating':
        filtered.sort((a, b) => b.rating - a.rating)
        break
      case 'newest':
      default:
        filtered.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
        break
    }

    return filtered
  }, [products, currentCategory, urlSale, priceRange, selectedSizes, selectedColors, sortBy])

  // Get all unique sizes and colors for filters
  const allSizes = useMemo(() => {
    const sizes = new Set()
    products.forEach(product => {
      product.sizes.forEach(size => sizes.add(size))
    })
    return Array.from(sizes).sort()
  }, [products])

  const allColors = useMemo(() => {
    const colors = new Set()
    products.forEach(product => {
      product.colors.forEach(color => colors.add(color))
    })
    return Array.from(colors).sort()
  }, [products])

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(price)
  }

  const handleCategoryChange = (category) => {
    setCategory(category)
    setSearchParams(prev => {
      if (category === 'all') {
        prev.delete('category')
      } else {
        prev.set('category', category)
      }
      return prev
    })
  }

  const clearFilters = () => {
    setPriceRange([0, 2000])
    setSelectedSizes([])
    setSelectedColors([])
  }

  const categories = [
    { id: 'all', name: 'All Products' },
    { id: 'men', name: 'Men' },
    { id: 'women', name: 'Women' },
    { id: 'accessories', name: 'Accessories' },
  ]

  const sortOptions = [
    { value: 'newest', label: 'Newest First' },
    { value: 'price-low', label: 'Price: Low to High' },
    { value: 'price-high', label: 'Price: High to Low' },
    { value: 'name', label: 'Name: A to Z' },
    { value: 'rating', label: 'Highest Rated' },
  ]

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="min-h-screen"
    >
      {/* Header */}
      <div className="bg-neutral-50 py-16">
        <div className="container-custom">
          <motion.div
            className="text-center"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-neutral-900 mb-4">
              {currentCategory === 'all' ? 'Shop All' : currentCategory.charAt(0).toUpperCase() + currentCategory.slice(1)}
            </h1>
            <p className="text-xl text-neutral-600">
              Discover our curated collection of premium fashion
            </p>
          </motion.div>
        </div>
      </div>

      <div className="container-custom py-12">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar Filters */}
          <div className={`lg:w-64 ${showFilters ? 'block' : 'hidden lg:block'}`}>
            <div className="sticky top-24 space-y-8">
              {/* Categories */}
              <div>
                <h3 className="text-lg font-semibold text-neutral-900 mb-4">Categories</h3>
                <div className="space-y-2">
                  {categories.map((category) => (
                    <button
                      key={category.id}
                      onClick={() => handleCategoryChange(category.id)}
                      className={`block w-full text-left px-4 py-2 rounded-lg transition-colors ${
                        currentCategory === category.id
                          ? 'bg-primary-100 text-primary-700'
                          : 'text-neutral-700 hover:bg-neutral-100'
                      }`}
                    >
                      {category.name}
                    </button>
                  ))}
                </div>
              </div>

              {/* Price Range */}
              <div>
                <h3 className="text-lg font-semibold text-neutral-900 mb-4">Price Range</h3>
                <div className="space-y-4">
                  <div className="flex items-center space-x-4">
                    <input
                      type="number"
                      value={priceRange[0]}
                      onChange={(e) => setPriceRange([parseInt(e.target.value) || 0, priceRange[1]])}
                      className="w-20 px-3 py-2 border border-neutral-300 rounded-md text-sm"
                      placeholder="Min"
                    />
                    <span className="text-neutral-500">-</span>
                    <input
                      type="number"
                      value={priceRange[1]}
                      onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value) || 2000])}
                      className="w-20 px-3 py-2 border border-neutral-300 rounded-md text-sm"
                      placeholder="Max"
                    />
                  </div>
                </div>
              </div>

              {/* Sizes */}
              <div>
                <h3 className="text-lg font-semibold text-neutral-900 mb-4">Sizes</h3>
                <div className="grid grid-cols-3 gap-2">
                  {allSizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => {
                        setSelectedSizes(prev =>
                          prev.includes(size)
                            ? prev.filter(s => s !== size)
                            : [...prev, size]
                        )
                      }}
                      className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                        selectedSizes.includes(size)
                          ? 'bg-neutral-900 text-white'
                          : 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Colors */}
              <div>
                <h3 className="text-lg font-semibold text-neutral-900 mb-4">Colors</h3>
                <div className="space-y-2">
                  {allColors.map((color) => (
                    <label key={color} className="flex items-center space-x-3 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={selectedColors.includes(color)}
                        onChange={() => {
                          setSelectedColors(prev =>
                            prev.includes(color)
                              ? prev.filter(c => c !== color)
                              : [...prev, color]
                          )
                        }}
                        className="w-4 h-4 text-primary-600 border-neutral-300 rounded focus:ring-primary-500"
                      />
                      <span className="text-neutral-700">{color}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Clear Filters */}
              <button
                onClick={clearFilters}
                className="w-full btn btn-secondary py-2 text-sm"
              >
                Clear Filters
              </button>
            </div>
          </div>

          {/* Main Content */}
          <div className="flex-1">
            {/* Controls Bar */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-8 gap-4">
              <div className="flex items-center space-x-4">
                <button
                  onClick={() => setShowFilters(!showFilters)}
                  className="lg:hidden flex items-center space-x-2 btn btn-secondary px-4 py-2"
                >
                  <Filter size={16} />
                  <span>Filters</span>
                </button>
                
                <span className="text-neutral-600">
                  {filteredProducts.length} products
                </span>
              </div>

              <div className="flex items-center space-x-4">
                {/* Sort Dropdown */}
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="px-4 py-2 border border-neutral-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
                >
                  {sortOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>

                {/* View Mode Toggle */}
                <div className="hidden sm:flex items-center border border-neutral-300 rounded-md">
                  <button
                    onClick={() => setViewMode('grid')}
                    className={`p-2 ${viewMode === 'grid' ? 'bg-neutral-900 text-white' : 'text-neutral-600 hover:text-neutral-900'}`}
                  >
                    <Grid size={16} />
                  </button>
                  <button
                    onClick={() => setViewMode('list')}
                    className={`p-2 ${viewMode === 'list' ? 'bg-neutral-900 text-white' : 'text-neutral-600 hover:text-neutral-900'}`}
                  >
                    <List size={16} />
                  </button>
                </div>
              </div>
            </div>

            {/* Products Grid */}
            <motion.div
              className={`grid gap-8 ${
                viewMode === 'grid'
                  ? 'grid-cols-1 md:grid-cols-2 xl:grid-cols-3'
                  : 'grid-cols-1'
              }`}
              layout
            >
              {filteredProducts.map((product, index) => (
                <motion.div
                  key={product.id}
                  className="group cursor-pointer"
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  layout
                >
                  <Link to={`/product/${product.id}`}>
                    <div className={`${viewMode === 'list' ? 'flex space-x-6' : 'space-y-4'}`}>
                      {/* Product Image */}
                      <div className={`relative overflow-hidden rounded-lg bg-neutral-100 ${
                        viewMode === 'list' 
                          ? 'w-48 h-48 flex-shrink-0' 
                          : 'aspect-[3/4]'
                      }`}>
                        {/* Sale Badge */}
                        {product.sale && (
                          <div className="absolute top-4 left-4 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-semibold z-10">
                            Sale
                          </div>
                        )}
                        
                        {/* Product Image */}
                        <img
                          src={product.images[0]}
                          alt={product.name}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                        />
                        
                        {/* Overlay */}
                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
                        
                        {/* Quick Add to Cart */}
                        {viewMode === 'grid' && (
                          <motion.button
                            onClick={(e) => {
                              e.preventDefault()
                              addItem(product)
                            }}
                            className="absolute bottom-4 left-4 right-4 bg-white text-neutral-900 py-3 rounded-lg font-semibold opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-4 group-hover:translate-y-0"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                          >
                            Quick Add to Cart
                          </motion.button>
                        )}
                      </div>
                      
                      {/* Product Info */}
                      <div className={`${viewMode === 'list' ? 'flex-1' : ''} space-y-2`}>
                        <h3 className="font-semibold text-neutral-900 group-hover:text-primary-600 transition-colors">
                          {product.name}
                        </h3>
                        
                        <p className="text-neutral-600 text-sm">
                          {product.category}
                        </p>
                        
                        {viewMode === 'list' && (
                          <p className="text-neutral-600 text-sm line-clamp-2">
                            {product.description}
                          </p>
                        )}
                        
                        <div className="flex items-center space-x-2">
                          <span className="text-lg font-bold text-neutral-900">
                            {formatPrice(product.price)}
                          </span>
                          {product.originalPrice && (
                            <span className="text-sm text-neutral-500 line-through">
                              {formatPrice(product.originalPrice)}
                            </span>
                          )}
                        </div>
                        
                        {/* Rating */}
                        <div className="flex items-center space-x-2">
                          <div className="flex">
                            {[...Array(5)].map((_, i) => (
                              <Star
                                key={i}
                                size={14}
                                className={`${
                                  i < Math.floor(product.rating)
                                    ? 'text-primary-500 fill-current'
                                    : 'text-neutral-300'
                                }`}
                              />
                            ))}
                          </div>
                          <span className="text-sm text-neutral-600">
                            ({product.reviews})
                          </span>
                        </div>
                        
                        {viewMode === 'list' && (
                          <motion.button
                            onClick={(e) => {
                              e.preventDefault()
                              addItem(product)
                            }}
                            className="btn btn-primary px-6 py-2 mt-4"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                          >
                            Add to Cart
                          </motion.button>
                        )}
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </motion.div>

            {/* No Products Found */}
            {filteredProducts.length === 0 && (
              <div className="text-center py-16">
                <h3 className="text-2xl font-semibold text-neutral-900 mb-4">
                  No products found
                </h3>
                <p className="text-neutral-600 mb-8">
                  Try adjusting your filters or browse our full collection
                </p>
                <button
                  onClick={() => {
                    setCategory('all')
                    clearFilters()
                    setSearchParams(new URLSearchParams())
                  }}
                  className="btn btn-primary px-8 py-3"
                >
                  View All Products
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export default Shop