import { fetchProducts , fetchallProducts } from '../../queries/get.js';

export const getProductsController = async (shopId, categoryId, masterCategoryId, productId, start, userId, end, isPromotional = null, isBestSeller = null) => {
  return await fetchProducts({ shopId, categoryId, masterCategoryId, productId, start, userId, end, isPromotional, isBestSeller });
};

export const getProductByIdController = async (productId) => {
  return await fetchProducts({ productId, byProductId: false });
};

export const getProductByproductIdController = async (productId) => {
  return await fetchProducts({ productId, byProductId: true });
};

export const getAllProductsController = async (shopId, start = null, userId = null, end = null, isPromotional = null, isBestSeller = null) => {
  return await fetchallProducts(shopId, start, userId, end, isPromotional, isBestSeller);
};

export default {
  getProductsController,
  getProductByIdController,
  getProductByproductIdController,
  getAllProductsController,
};
