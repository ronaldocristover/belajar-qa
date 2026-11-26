const INITIAL_PRODUCTS = [
  { id: 'tubruk-250', shortName: 'Tubruk', name: 'Kopi Tubruk 250g', price: 50_000, stock: 10 },
  { id: 'susu-botol', shortName: 'Susu Botol', name: 'Kopi Susu Botol', price: 25_000, stock: 5 },
  { id: 'tumbler', shortName: 'Tumbler', name: 'Tumbler', price: 80_000, stock: 2 }
]

export function createStore() {
  return {
    user: { email: 'siswa@kampus.test' },
    products: INITIAL_PRODUCTS.map((p) => ({ ...p })), // deep copy for safety
    cart: [],
    coupon: null, // { code, accepted, discount }
    usedCouponsByAccount: new Map(), // accountEmail -> Set(codes)
    now: new Date(), // can be injected in tests
    flags: {
      labReset: process.env.LAB_RESET === '1'
    },
    ui: {
      // Free shipping threshold used for display texts only.
      // On the FIX branch this must match domain (150_000).
      // On the BUGGY branch L7: set to 100_000 to plant the mismatch.
      displayFreeShippingThreshold: 150_000
    }
  }
}

export function resetStore(store) {
  store.products = INITIAL_PRODUCTS.map((p) => ({ ...p }))
  store.cart = []
  store.coupon = null
  store.now = new Date()
  // intentionally keep usedCouponsByAccount to simulate real usage across orders
}

export function getProductById(store, productId) {
  return store.products.find((p) => p.id === productId) || null
}

