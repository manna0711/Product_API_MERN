const mongoose=require('mongoose')
const Schema=mongoose.Schema



const ProductSchema=new Schema({

    name:{
        type:String,
        require:true
    },
    price:{
        type:String,
        require:true
    },
    description:{
        type:String,
        require:true
    },
    color:{
        type:Array,
        require:true
    },
    size:{
        type:Array,
        require:true
    },
    status:{
        type:Boolean,
        require:true
    },
    brand_name:{
        type:String,
        require:true
    },
    image: {
        type: String,
        require: true
    },
    // images:{
    //     type:[String],
    //     require:true
    // },
    isDeleted: {
        type: Boolean,
        default: false
    }

},
{ timestamps: true})

const ProductModel=mongoose.model('product',ProductSchema)
module.exports=ProductModel