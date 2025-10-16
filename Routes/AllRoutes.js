import express from "express";

import userRouter from './user.js'
import productRouter from './product.js'
import cartRouter from './cart.js'
import addressRouter from './address.js'
import paymentRouter from './payment.js'

const router = express.Router();


// user Router
router.use('/api/user',userRouter)

// product Router
router.use('/api/product',productRouter)

// cart Router
router.use('/api/cart',cartRouter)

// address Router
router.use('/api/address',addressRouter)

// payment Router
router.use('/api/payment',paymentRouter)

export default router;