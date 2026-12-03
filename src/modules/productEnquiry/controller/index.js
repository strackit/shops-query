import { addProductEnquiry } from '../mutations/add.js';

/**
 * Controller to send a product enquiry
 * @param {Object} input - { shopId, productId, userId }
 * @returns {Promise<Object>} - Saved enquiry (id, shopId, productId, userName, userMobile, timestamp)
 */
export const addProductEnquiryController = async (input) => {
  try {
    return await addProductEnquiry(input);
  } catch (error) {
    console.error('Controller failed to add product enquiry:', error.message || error);
    throw error;
  }
};

export default addProductEnquiryController;
