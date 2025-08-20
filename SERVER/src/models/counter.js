import mongoose from "mongoose";

const conterSchema = new mongoose.Schema({
    name:{type:String, required:true, unique: true},
    sequence_value:{type: Number, default:0},
});

const Counter = mongoose.model("Counter", conterSchema);

export default Counter;