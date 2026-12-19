import mongoose from 'mongoose';

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Product name is required'],
      trim: true,
      maxlength: [200, 'Product name cannot exceed 200 characters'],
    },
    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    category: {
      type: String,
      enum: {
        values: ['combo', 'inverter', 'battery'],
        message: 'Category must be "combo", "inverter", or "battery"',
      },
      required: [true, 'Category is required'],
    },
    brand: {
      type: String,
      required: [true, 'Brand is required'],
      trim: true,
    },
    capacity: {
      type: String,
      trim: true, // e.g. "150Ah", "1kVA"
    },
    technology: {
      type: String,
      trim: true, // e.g. "Tubular", "Flat Plate", "Pure Sine Wave"
    },
    warranty: {
      type: String,
      trim: true,
    },
    batteryWarranty: {
      type: String,
      trim: true,
    },
    inverterWarranty: {
      type: String,
      trim: true,
    },
    loadCapacity: {
      type: String,
      trim: true,
    },
    price: {
      type: Number,
    },
    priceLabel: {
      type: String,
      trim: true,
    },
    description: {
      type: String,
      trim: true,
      maxlength: [1000, 'Description cannot exceed 1000 characters'],
    },
    features: {
      type: [String],
      default: [],
    },
    imageUrl: {
      type: String,
      default: null,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true, // adds createdAt and updatedAt
  }
);

// Index for filtering performance
productSchema.index({ category: 1, brand: 1 });
productSchema.index({ isActive: 1 });

const Product = mongoose.model('Product', productSchema);

export default Product;

