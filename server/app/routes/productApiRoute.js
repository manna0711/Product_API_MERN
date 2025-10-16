const express=require('express')
const ProductApiController=require('../controller/ProductApiController')
const ProductImageUpload = require('../helper/productImageUpload')
const { AuthCheck } = require('../middleware/Auth')
const router=express.Router()



router.get('/product', ProductApiController.Productlist)

// router.use(AuthCheck)
router.post('/create/product',ProductImageUpload.single('image'),ProductApiController.createProduct)
router.get('/product/edit/:id',ProductApiController.editProduct)
router.post('/product/update/:id',ProductImageUpload.single('image'),ProductApiController.updateProduct)
router.delete('/product/delete/:id',ProductApiController.deleteProduct)



module.exports=router