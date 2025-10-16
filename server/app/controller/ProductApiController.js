const ErrorCode = require("../helper/httpStatusCode");
const ProductModel = require("../model/product")
const fs = require('fs')
const path = require('path')


class ProductApiController {

    //create product

    async createProduct(req, res) {
        try {
            const { name, price, description, color, size, brand_name } = req.body

            //Every field is required
            if (!name || !price || !description || !color || !size || !brand_name) {
                return res.status(400).json({
                    status: false,
                    message: "All fields are required"
                });
            }

            //name validation
            if (name.length < 3) {
                return res.status(400).json({
                    status: false,
                    message: "minimum 3 characters"
                });
            }
            else if (name.length > 40) {
                return res.status(400).json({
                    status: false,
                    message: "maximum 40 characters"
                });
            }

            //price validation
            if (price.length < 3) {
                return res.status(400).json({
                    status: false,
                    message: "minimum 3 characters"
                });
            }
            else if (price.length > 40) {
                return res.status(400).json({
                    status: false,
                    message: "maximum 40 characters"
                });
            }

            //brand_name validation
            if (brand_name.length < 3) {
                return res.status(400).json({
                    status: false,
                    message: "minimum 3 characters"
                });
            }
            else if (brand_name.length > 40) {
                return res.status(400).json({
                    status: false,
                    message: "maximum 40 characters"
                });
            }

            //validation for product description
            if (description.length < 10) {
                return res.status(400).json({
                    status: false,
                    message: "minimum 10 characters"
                });
            }
            else if (description.length > 500) {
                return res.status(400).json({
                    status: false,
                    message: "maximum 500 characters"
                });
            }

            const pdata = new ProductModel({
                name, price, description, color, size, brand_name
            })
            

            if (req.file) {
                pdata.image = req.file.path
            }

            const data = await pdata.save()

            return res.status(ErrorCode.Create).json({
                status: true,
                message: "Product created successfully",
                data: data
            })
        }
        catch (error) {
            return res.status(ErrorCode.InternalServerError).json({
                status: false,
                message: error.message
            })
        }
    }

    //get all product

    async Productlist(req, res) {
        try {
            // console.log(req.body);
            const product = await ProductModel.find()

            return res.status(ErrorCode.Ok).json({
                status: true,
                message: "all product getting successfull",
                total: product.length,
                data: product
            })

        }
        catch (error) {
            return res.status(ErrorCode.InternalServerError).json({
                status: false,
                message: error.message
            })
        }
    }

    //for getting single product
    async editProduct(req, res) {
        try {
            const id = req.params.id

            const edit = await ProductModel.findById(id)

            if (!edit) {
                return res.status(ErrorCode.NotFound).json({
                    status: false,
                    message: "Product not found"
                })
            }

            return res.status(ErrorCode.Ok).json({
                status: true,
                message: "getting product data",
                data: edit
            })

        } catch (error) {
            return res.status(ErrorCode.InternalServerError).json({
                status: false,
                message: error.message
            })
        }
    }

    //for update
    async updateProduct(req, res) {
        try {
            const id = req.params.id

            const existingProduct = await ProductModel.findById(id)
            if (!existingProduct) {
                return res.status(ErrorCode.NotFound).json({
                    status: false,
                    message: "Product not found",
                })
            }

            //delete old image if new one is uploaded

            if (req.file && existingProduct.image) {
                const fileName = path.basename(existingProduct.image);
                const oldImagePath = path.join(__dirname, '..', '..', 'uploads', fileName);
                console.log("Trying to delete:", oldImagePath);


                fs.unlink(oldImagePath, (error) => {
                    if (error) {
                        console.log("Failed to delete old image:", error.message);
                    }
                    else {
                        console.log("Old product image deleted:", fileName);

                    }
                })
            }

            const updatedData = {
                ...req.body,
            }

            if (req.file) {
                updatedData.image = req.file.filename;
            }

            await ProductModel.findByIdAndUpdate(id, updatedData)

            return res.status(ErrorCode.Create).json({
                status: true,
                message: "Product Update Successfull",

            })

        } catch (error) {
            return res.status(ErrorCode.InternalServerError).json({
                status: false,
                message: error.message
            })
        }
    }

    //for delete
    async deleteProduct(req, res) {
        try {
            const id = req.params.id


            const product = await ProductModel.findById(id);
            if (!product) {
                return res.status(ErrorCode.NotFound).json({
                    status: false,
                    message: "Product not found",
                });
            }

            if (product.image) {
                const fileName = path.basename(product.image); // remove path if exists
                const imagePath = path.join(__dirname, '..', '..', 'uploads', fileName);

                fs.unlink(imagePath, (err) => {
                    if (err) {
                        console.error('Failed to delete image:', err.message);
                    } else {
                        console.log('Image deleted:', fileName);
                    }
                });
            }

            await ProductModel.findByIdAndDelete(id)

            return res.status(ErrorCode.Create).json({
                status: true,
                message: "Product deleted succesfully",

            })

        } catch (error) {
            return res.status(ErrorCode.InternalServerError).json({
                status: false,
                message: error.message
            })
        }
    }
}


module.exports = new ProductApiController()