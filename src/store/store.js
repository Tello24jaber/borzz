import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import toast from 'react-hot-toast'

// Cart Store
export const useCartStore = create(
  persist(
    (set, get) => ({
      items: [],
      isOpen: false,
      
      addItem: (product, size = 'M', quantity = 1) => {
        const existingItem = get().items.find(
          item => item.id === product.id && item.size === size
        )
        
        if (existingItem) {
          set(state => ({
            items: state.items.map(item =>
              item.id === product.id && item.size === size
                ? { ...item, quantity: item.quantity + quantity }
                : item
            )
          }))
          toast.success(`Updated quantity in cart`)
        } else {
          set(state => ({
            items: [...state.items, { ...product, size, quantity }]
          }))
          toast.success(`${product.name} added to cart`)
        }
      },
      
      removeItem: (id, size) => {
        set(state => ({
          items: state.items.filter(
            item => !(item.id === id && item.size === size)
          )
        }))
        toast.success('Item removed from cart')
      },
      
      updateQuantity: (id, size, quantity) => {
        if (quantity <= 0) {
          get().removeItem(id, size)
          return
        }
        
        set(state => ({
          items: state.items.map(item =>
            item.id === id && item.size === size
              ? { ...item, quantity }
              : item
          )
        }))
      },
      
      clearCart: () => {
        set({ items: [] })
        toast.success('Cart cleared')
      },
      
      openCart: () => set({ isOpen: true }),
      closeCart: () => set({ isOpen: false }),
      toggleCart: () => set(state => ({ isOpen: !state.isOpen })),
      
      getCartTotal: () => {
        return get().items.reduce((total, item) => {
          return total + (item.price * item.quantity)
        }, 0)
      },
      
      getCartCount: () => {
        return get().items.reduce((total, item) => total + item.quantity, 0)
      }
    }),
    {
      name: 'borzz-cart'
    }
  )
)

// UI Store
export const useUIStore = create((set) => ({
  mobileMenuOpen: false,
  searchOpen: false,
  currentCategory: 'all',
  sortBy: 'newest',
  
  toggleMobileMenu: () => set(state => ({ mobileMenuOpen: !state.mobileMenuOpen })),
  closeMobileMenu: () => set({ mobileMenuOpen: false }),
  
  toggleSearch: () => set(state => ({ searchOpen: !state.searchOpen })),
  closeSearch: () => set({ searchOpen: false }),
  
  setCategory: (category) => set({ currentCategory: category }),
  setSortBy: (sortBy) => set({ sortBy })
}))

// Product Store
export const useProductStore = create((set, get) => ({
  products: [],
  featuredProducts: [],
  categories: ['all', 'men', 'women', 'accessories'],
  loading: false,
  error: null,
  
  setProducts: (products) => set({ products }),
  setFeaturedProducts: (products) => set({ featuredProducts: products }),
  setLoading: (loading) => set({ loading }),
  setError: (error) => set({ error }),
  
  getProductById: (id) => {
    return get().products.find(product => product.id === id)
  },
  
  getFilteredProducts: () => {
    const { products } = get()
    const { currentCategory, sortBy } = useUIStore.getState()
    
    let filtered = products
    
    // Filter by category
    if (currentCategory !== 'all') {
      filtered = filtered.filter(product => 
        product.category.toLowerCase() === currentCategory.toLowerCase()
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
      case 'newest':
      default:
        filtered.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
        break
    }
    
    return filtered
  }
}))