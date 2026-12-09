const Product = require('../Model/productmodel');
exports.createproduct = async (req, res) => {
  try {
    const { name, image, brand, size } = req.body;
    if (!name || !image || !brand || !size) {
      return res
        .status(400)
        .json({ message: 'please provide all required fields' });
    }
    const newProduct = new Product({
      name,
      image,
      brand,
      size,
    });

    await newProduct.save();
    return res.status(201).json({
      message: 'Item added successfully',
    });
  } catch (error) {
    return res.status(500).json({ message: 'internal server error' });
  }
};

exports.getProduct = async (req, res) => {
  try {
    const products = await Product.find();
    return res.status(200).json({
      message: 'Product fetched successfully',
      products: products,
    });
  } catch {
    return res.status(500).json({
      message: 'internal server error',
    });
  }
};

exports.updateProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const updateData = await Product.findOneAndUpdate({ _id: id }, req.body, {
      new: true,
    });
    if (!updateData) {
      return res.status(400).json({
        message: 'Product not found',
      });
    }
    return res.status(200).json({
      message: 'Product upadted successfully',
    });
  } catch {
    return res.status(500).json({
      message: 'internal server error',
    });
  }
};

exports.deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const deletedata = await Product.findOneAndDelete({ _id: id });
    if (!deletedata) {
      return res.status(400).json({
        message: 'Product not found',
      });
    }
    return res.status(200).json({
      message: 'Product delete successfully',
    });
  } catch {
    return res.status(500).json({
      message: 'internal server error',
    });
  }
};
