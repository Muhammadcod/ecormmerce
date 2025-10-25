import mongoose from "mongoose";

const {Schema, SchemaTypes} = mongoose

const cartItemSchema = new Schema({
    productId: {type: Schema.Types.ObjectId, ref:'Product', required:true},
    quantity: {type: Number, required:true, min: 1},
    price: {type: Number, required:true}
})

const cartSchema = new Schema({
    userId: {type: Schema.Types.ObjectId, ref:'User', required:true},
    items: [cartItemSchema]
})

export default mongoose.model('Cart', cartSchema)