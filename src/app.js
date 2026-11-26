import express from 'express'
import { createStore, getProductById, resetStore } from './store.js'
import { addToCart, updateQty } from './cart.js'
import { tryApplyCoupon, evaluateOrder, finalizePayment } from './checkout.js'
import { renderCartPage, renderReceipt } from './view.js'

export function createApp(store = createStore()) {
  const app = express()
  app.use(express.json())
  app.use(express.urlencoded({ extended: true }))

  app.get('/', (req, res) => {
    res.type('html').send(renderCartPage(store))
  })

  app.post('/cart/items', (req, res) => {
    const product = getProductById(store, req.body.productId)
    if (!product) return res.redirect('/')
    addToCart(store.cart, product, 1)
    res.redirect('/')
  })

  app.post('/cart/update', (req, res) => {
    const product = getProductById(store, req.body.productId)
    const qty = Number(req.body.qty)
    if (!product || Number.isNaN(qty)) return res.redirect('/')
    updateQty(store.cart, product, qty)
    res.redirect('/')
  })

  app.post('/coupon', (req, res) => {
    tryApplyCoupon(store, req.body.code?.trim())
    res.redirect('/')
  })

  app.post('/checkout', (req, res) => {
    const succeed = req.body?.result !== 'fail'
    const result = finalizePayment(store, { succeed })
    res.type('html').send(renderReceipt(store, result))
  })

  // Simple JSON API for tests/demo
  app.get('/api/order', (req, res) => {
    res.json(evaluateOrder(store))
  })

  // Lab reset endpoint
  app.post('/lab/reset', (req, res) => {
    if (!store.flags.labReset) {
      return res.status(403).json({ ok: false, reason: 'lab-reset-disabled' })
    }
    resetStore(store)
    res.json({ ok: true })
  })

  return app
}

