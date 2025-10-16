import mongoose from "mongoose";

const dressSchema = new mongoose.Schema({
  name: { type: String, required: true },
  price: { type: Number, required: true },
  images: [{ type: String, required: true }], // array for multiple images
  createdAt: { type: Date, default: Date.now },
});

const Dress = mongoose.model("Dress", dressSchema);
export default Dress;
