import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Star, 
  Heart, 
  Share2, 
  Minus, 
  Plus, 
  ShoppingBag, 
  Truck, 
  Shield, 
  RotateCcw,
  ChevronLeft,
  ChevronRight,
  Check,
  ArrowLeft
} from 'lucide-react'
import { useProductStore, useCartStore } from '../store/store'

const ProductDetail = () => {
  const { id } = useParams()
  const { getProductById, products } = useProductStore()
  const { addItem } = useCartStore()
  
  const product = getProductById(parseInt(id))
  const [selectedImage, setSelectedImage] = useState(0)
  const [selectedSize, setSelectedSize] = useState('')
  const [selectedColor, setSelectedColor] = useState('')
  const [quantity, setQuantity] = useState(1)
  const [activeTab, setActiveTab] = useState('description')
  const [isWishlisted, setIsWishlisted] = useState(false)

  // Related products
  const relatedProducts = products
    .filter(p => p.category === product?.category && p.id !== product?.id)
    .slice(0, 4)

  useEffect(() => {
    if (product) {
      setSelectedSize(product.sizes[0] || '')
      setSelectedColor(product.colors[0] || '')
    }
  }, [product])

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-semibold text-neutral-900 mb-4">
            Product not found
          </h2>
          <Link
            to="/shop"
            className="inline-flex items-center space-x-2 btn btn-primary"
          >
            <ArrowLeft size={20} />
            <span>Back to Shop</span>
          </Link>
        </div>
      </div>
    )
  }

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(price)
  }

  const handleAddToCart = () => {
    if (!selectedSize) {
      alert('Please select a size')
      return
    }
    addItem(product, selectedSize, quantity)
  }

  const handleImageNavigation = (direction) => {
    if (direction === 'prev') {
      setSelectedImage(prev => 
        prev === 0 ? product.images.length - 1 : prev - 1
      )
    } else {
      setSelectedImage(prev => 
        prev === product.images.length - 1 ? 0 : prev + 1
      )
    }
  }

  const tabs = [
    { id: 'description', label: 'Description' },
    { id: 'details', label: 'Details' },
    { id: 'shipping', label: 'Shipping' },
    { id: 'reviews', label: 'Reviews' }
  ]

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="min-h-screen"
    >
      {/* Breadcrumb */}
      <div className="bg-neutral-50 py-4">
        <div className="container-custom">
          <nav className="flex items-center space-x-2 text-sm text-neutral-600">
            <Link to="/" className="hover:text-neutral-900">Home</Link>
            <span>/</span>
            <Link to="/shop" className="hover:text-neutral-900">Shop</Link>
            <span>/</span>
            <Link to={`/shop?category=${product.category.toLowerCase()}`} className="hover:text-neutral-900">
              {product.category}
            </Link>
            <span>/</span>
            <span className="text-neutral-900">{product.name}</span>
          </nav>
        </div>
      </div>

      <div className="container-custom py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Product Images */}
          <div className="space-y-4">
            {/* Main Image */}
            <div className="relative aspect-square bg-neutral-100 rounded-lg overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.img
                  key={selectedImage}
                  src={product.images[selectedImage]}
                  alt={product.name}
                  className="w-full h-full object-cover"
                  initial={{ opacity: 0, scale: 1.1 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                />
              </AnimatePresence>
              
              {/* Sale Badge */}
              {product.sale && (
                <div className="absolute top-4 left-4 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                  Sale
                </div>
              )}

              {/* Navigation Arrows */}
              {product.images.length > 1 && (
                <>
                  <button
                    onClick={() => handleImageNavigation('prev')}
                    className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/80 hover:bg-white rounded-full flex items-center justify-center transition-colors"
                  >
                    <ChevronLeft size={20} />
                  </button>
                  <button
                    onClick={() => handleImageNavigation('next')}
                    className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/80 hover:bg-white rounded-full flex items-center justify-center transition-colors"
                  >
                    <ChevronRight size={20} />
                  </button>
                </>
              )}

              {/* Image Indicators */}
              {product.images.length > 1 && (
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex space-x-2">
                  {product.images.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setSelectedImage(index)}
                      className={`w-2 h-2 rounded-full transition-colors ${
                        selectedImage === index ? 'bg-white' : 'bg-white/50'
                      }`}
                    />
                  ))}
                </div>
              )}
            </div>

            {/* Thumbnail Images */}
            {product.images.length > 1 && (
              <div className="flex space-x-3">
                {product.images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={`w-20 h-20 bg-neutral-100 rounded-lg overflow-hidden border-2 transition-colors ${
                      selectedImage === index
                        ? 'border-primary-500'
                        : 'border-transparent hover:border-neutral-300'
                    }`}
                  >
                    <img
                      src={image}
                      alt={`${product.name} ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Info */}
          <div className="space-y-8">
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="text-3xl md:text-4xl font-serif font-bold text-neutral-900 mb-4">
                {product.name}
              </h1>

              {/* Rating */}
              <div className="flex items-center space-x-4 mb-6">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={18}
                      className={`${
                        i < Math.floor(product.rating)
                          ? 'text-primary-500 fill-current'
                          : 'text-neutral-300'
                      }`}
                    />
                  ))}
                </div>
                <span className="text-neutral-600">
                  {product.rating} ({product.reviews} reviews)
                </span>
              </div>

              {/* Price */}
              <div className="flex items-center space-x-4 mb-8">
                <span className="text-3xl font-bold text-neutral-900">
                  {formatPrice(product.price)}
                </span>
                {product.originalPrice && (
                  <span className="text-xl text-neutral-500 line-through">
                    {formatPrice(product.originalPrice)}
                  </span>
                )}
                {product.sale && (
                  <span className="bg-red-100 text-red-700 px-3 py-1 rounded-full text-sm font-semibold">
                    Save {Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}%
                  </span>
                )}
              </div>

              {/* Description */}
              <p className="text-neutral-600 leading-relaxed mb-8">
                {product.description}
              </p>

              {/* Size Selection */}
              <div className="space-y-4 mb-8">
                <h3 className="text-lg font-semibold text-neutral-900">
                  Size: {selectedSize}
                </h3>
                <div className="flex space-x-3">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`w-12 h-12 rounded-lg border-2 font-medium transition-colors ${
                        selectedSize === size
                          ? 'border-neutral-900 bg-neutral-900 text-white'
                          : 'border-neutral-300 text-neutral-700 hover:border-neutral-500'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Color Selection */}
              <div className="space-y-4 mb-8">
                <h3 className="text-lg font-semibold text-neutral-900">
                  Color: {selectedColor}
                </h3>
                <div className="flex space-x-3">
                  {product.colors.map((color) => (
                    <button
                      key={color}
                      onClick={() => setSelectedColor(color)}
                      className={`px-4 py-2 rounded-lg border-2 text-sm font-medium transition-colors ${
                        selectedColor === color
                          ? 'border-neutral-900 bg-neutral-900 text-white'
                          : 'border-neutral-300 text-neutral-700 hover:border-neutral-500'
                      }`}
                    >
                      {color}
                    </button>
                  ))}
                </div>
              </div>

              {/* Quantity */}
              <div className="space-y-4 mb-8">
                <h3 className="text-lg font-semibold text-neutral-900">Quantity</h3>
                <div className="flex items-center space-x-4">
                  <div className="flex items-center border border-neutral-300 rounded-lg">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="p-3 hover:bg-neutral-100 transition-colors"
                    >
                      <Minus size={16} />
                    </button>
                    <span className="px-4 py-3 font-semibold">{quantity}</span>
                    <button
                      onClick={() => setQuantity(quantity + 1)}
                      className="p-3 hover:bg-neutral-100 transition-colors"
                    >
                      <Plus size={16} />
                    </button>
                  </div>
                  
                  {product.inStock ? (
                    <span className="flex items-center space-x-2 text-green-600">
                      <Check size={16} />
                      <span className="text-sm">In Stock</span>
                    </span>
                  ) : (
                    <span className="text-red-600 text-sm">Out of Stock</span>
                  )}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-4 mb-8">
                <motion.button
                  onClick={handleAddToCart}
                  disabled={!product.inStock}
                  className="w-full btn btn-primary py-4 text-lg disabled:opacity-50 disabled:cursor-not-allowed"
                  whileHover={product.inStock ? { scale: 1.02 } : {}}
                  whileTap={product.inStock ? { scale: 0.98 } : {}}
                >
                  <ShoppingBag size={20} className="mr-2" />
                  {product.inStock ? 'Add to Cart' : 'Out of Stock'}
                </motion.button>

                <div className="flex space-x-4">
                  <motion.button
                    onClick={() => setIsWishlisted(!isWishlisted)}
                    className={`flex-1 btn py-3 transition-colors ${
                      isWishlisted
                        ? 'bg-red-50 text-red-600 border-red-200 hover:bg-red-100'
                        : 'btn-secondary'
                    }`}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Heart size={18} className={`mr-2 ${isWishlisted ? 'fill-current' : ''}`} />
                    {isWishlisted ? 'Wishlisted' : 'Add to Wishlist'}
                  </motion.button>

                  <motion.button
                    className="flex-1 btn btn-secondary py-3"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Share2 size={18} className="mr-2" />
                    Share
                  </motion.button>
                </div>
              </div>

              {/* Features */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 py-8 border-t border-neutral-200">
                <div className="flex items-center space-x-3 text-sm">
                  <Truck size={20} className="text-primary-600" />
                  <div>
                    <p className="font-medium text-neutral-900">Free Shipping</p>
                    <p className="text-neutral-600">Orders over $200</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3 text-sm">
                  <RotateCcw size={20} className="text-primary-600" />
                  <div>
                    <p className="font-medium text-neutral-900">Easy Returns</p>
                    <p className="text-neutral-600">30 days return</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3 text-sm">
                  <Shield size={20} className="text-primary-600" />
                  <div>
                    <p className="font-medium text-neutral-900">Secure Payment</p>
                    <p className="text-neutral-600">SSL encrypted</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Product Details Tabs */}
        <div className="mt-16 border-t border-neutral-200">
          <div className="flex space-x-8 pt-8">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`pb-4 px-2 border-b-2 font-medium transition-colors ${
                  activeTab === tab.id
                    ? 'border-neutral-900 text-neutral-900'
                    : 'border-transparent text-neutral-600 hover:text-neutral-900'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="py-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
                className="prose prose-neutral max-w-none"
              >
                {activeTab === 'description' && (
                  <div>
                    <p className="text-neutral-600 leading-relaxed">
                      {product.description}
                    </p>
                    <p className="text-neutral-600 leading-relaxed mt-4">
                      This premium piece represents the perfect blend of luxury, comfort, and style. 
                      Crafted with meticulous attention to detail using only the finest materials, 
                      each item is designed to elevate your wardrobe and provide lasting quality that you can depend on.
                    </p>
                  </div>
                )}
                
                {activeTab === 'details' && (
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold text-neutral-900">Product Details</h3>
                    <dl className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <dt className="font-medium text-neutral-900">Category</dt>
                        <dd className="text-neutral-600">{product.category}</dd>
                      </div>
                      <div>
                        <dt className="font-medium text-neutral-900">Available Sizes</dt>
                        <dd className="text-neutral-600">{product.sizes.join(', ')}</dd>
                      </div>
                      <div>
                        <dt className="font-medium text-neutral-900">Available Colors</dt>
                        <dd className="text-neutral-600">{product.colors.join(', ')}</dd>
                      </div>
                      <div>
                        <dt className="font-medium text-neutral-900">Stock Status</dt>
                        <dd className={product.inStock ? 'text-green-600' : 'text-red-600'}>
                          {product.inStock ? 'In Stock' : 'Out of Stock'}
                        </dd>
                      </div>
                    </dl>
                  </div>
                )}
                
                {activeTab === 'shipping' && (
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold text-neutral-900">Shipping Information</h3>
                    <div className="space-y-3">
                      <p className="text-neutral-600">
                        <strong>Free Standard Shipping:</strong> Orders over $200 qualify for free standard shipping (5-7 business days).
                      </p>
                      <p className="text-neutral-600">
                        <strong>Express Shipping:</strong> 2-3 business days for $15.
                      </p>
                      <p className="text-neutral-600">
                        <strong>Overnight Shipping:</strong> Next business day for $25.
                      </p>
                      <p className="text-neutral-600">
                        <strong>International Shipping:</strong> Available to select countries (7-14 business days).
                      </p>
                    </div>
                  </div>
                )}
                
                {activeTab === 'reviews' && (
                  <div className="space-y-6">
                    <div className="flex items-center justify-between">
                      <h3 className="text-lg font-semibold text-neutral-900">Customer Reviews</h3>
                      <div className="flex items-center space-x-2">
                        <div className="flex">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              size={16}
                              className={`${
                                i < Math.floor(product.rating)
                                  ? 'text-primary-500 fill-current'
                                  : 'text-neutral-300'
                              }`}
                            />
                          ))}
                        </div>
                        <span className="font-medium">{product.rating}</span>
                        <span className="text-neutral-600">({product.reviews} reviews)</span>
                      </div>
                    </div>
                    
                    <p className="text-neutral-600">
                      Customer reviews and ratings will be displayed here. This is a demo version 
                      of the product detail page.
                    </p>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="mt-16">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-3xl font-serif font-bold text-neutral-900 mb-8 text-center">
                You Might Also Like
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                {relatedProducts.map((relatedProduct, index) => (
                  <motion.div
                    key={relatedProduct.id}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    className="group"
                  >
                    <Link to={`/product/${relatedProduct.id}`}>
                      <div className="relative overflow-hidden rounded-lg bg-neutral-100 aspect-[3/4] mb-4">
                        <img
                          src={relatedProduct.images[0]}
                          alt={relatedProduct.name}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                        />
                      </div>
                      <h3 className="font-semibold text-neutral-900 group-hover:text-primary-600 transition-colors">
                        {relatedProduct.name}
                      </h3>
                      <p className="text-lg font-bold text-neutral-900 mt-2">
                        {formatPrice(relatedProduct.price)}
                      </p>
                    </Link>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        )}
      </div>
    </motion.div>
  )
}

export default ProductDetail