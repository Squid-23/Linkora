import {
  getAllProducts,
  getProductById,
  getAllCategories,
} from "../services/product.service.js";

export const listProducts = async (req, res, next) => {
  try {
    const { search, category } = req.query;

    const products = await getAllProducts({
      search: search?.trim(),
      category: category?.trim(),
    });

    res.status(200).json({
      success: true,
      message: "Products retrieved successfully",
      data: products,
      total: products.length,
    });
  } catch (error) {
    next(error);
  }
};

export const showProduct = async (req, res, next) => {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({
        success: false,
        message: "Invalid product ID",
      });
    }

    const product = await getProductById(id);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    res.status(200).json({
      success: true,
      data: product,
    });
  } catch (error) {
    next(error);
  }
};

export const listCategories = async (req, res, next) => {
  try {
    const categories = await getAllCategories();

    res.status(200).json({
      success: true,
      data: categories,
    });
  } catch (error) {
    next(error);
  }
};
