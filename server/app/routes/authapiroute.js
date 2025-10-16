const express=require('express')
const AuthController = require('../controller/AuthController')
const { AuthCheck } = require('../middleware/Auth')

const router=express.Router()




router.post('/register',AuthController.register)
router.post('/verify/email',AuthController.verifyEmail)
router.post('/resend-otp', AuthController.resendOTP)
router.post('/login',AuthController.login)
router.use(AuthCheck)






module.exports=router