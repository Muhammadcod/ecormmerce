import mongoose from 'mongoose'

const {Schema} = mongoose

const productSchema = new Schema({
    name: {type: String, required:true},
    description: {type: String},
    price: {type:Number, required:true},
    category: {type:String, required:true},
    stock: {type:Number, required:true},
    imageUrl: {type:String}
}, {timestamps:true})

export default mongoose.model('Product', productSchema)
