import { addProductEnquiryController } from '../modules/productEnquiry/controller/index.js';

(async () => {
  try {
    const enquiryInput = {
      shopId: 462,     // Replace with a valid shop ID
      productId: 9055, // Replace with a product ID that belongs to the shop
      userId: 1,       // Replace with a valid user ID
    };

    console.log('Testing addProductEnquiryController with input:', enquiryInput);

    const result = await addProductEnquiryController(enquiryInput);

    console.log('✅ Product enquiry added successfully!');
    console.log('Result:', JSON.stringify(result, null, 2));
  } catch (error) {
    console.error('❌ Test error:', error.message || error);
    if (error.graphQLErrors) {
      console.error('GraphQL Errors:', error.graphQLErrors);
    }
    if (error.networkError) {
      console.error('Network Error:', error.networkError);
    }
  }
})();
