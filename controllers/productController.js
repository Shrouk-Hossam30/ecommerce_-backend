const Product = require("../models/products");
const productSchema = require("../controllers/productValidator");

exports.getProducts = async (req, res) => {
  const products = await Product.find().populate("categoryId");
  res.json(products);
};

exports.getProduct = async (req, res) => {
  const product = await Product.findById(req.params.id).populate("categoryId");
  if (!product) return res.status(404).json({ message: "Not found" });
  res.json(product);
};

exports.createProduct = async (req, res) => {
  const { error } = productSchema.validate(req.body);
  if (error) return res.status(400).json({ message: error.details[0].message });
  const product = await Product.create(req.body);
  res.status(201).json(product);
};

exports.updateProduct = async (req, res) => {
  const product = await Product.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
  });
  if (!product) return res.status(404).json({ message: "Not found" });
  res.json(product);
};

exports.deleteProduct = async (req, res) => {
  const product = await Product.findByIdAndDelete(req.params.id);
  if (!product) return res.status(404).json({ message: "Not found" });
  res.json({ message: "Deleted" });
};

// Upload Image
exports.uploadImage = async (req, res) => {
  if (!req.file) return res.status(400).json({ message: "No file" });
  const product = await Product.findByIdAndUpdate(
    req.params.id,
    { image: req.file.path },
    { new: true },
  );
  res.json(product);
};
