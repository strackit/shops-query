import client, { gql } from '../../../utils/apolloClient.js';

export const PRODUCT_ENQUIRY = gql`
  mutation ProductEnquiry($shopId: Int, $productId: Int, $userId: Int) {
    ProductEnquiry(shopId: $shopId, productId: $productId, userId: $userId) {
      id
      shopId
      productId
      userName
      userMobile
      timestamp
    }
  }
`;

/**
 * Create a product enquiry. The server looks up the customer's name and
 * mobile from userId, so only the ids are sent.
 * @param {{ shopId: number, productId: number, userId: number }} input
 * @returns {Promise<Object|null>} The saved enquiry
 */
export const addProductEnquiry = async ({ shopId, productId, userId } = {}) => {
  try {
    const response = await client.mutate({
      mutation: PRODUCT_ENQUIRY,
      variables: {
        shopId: Number(shopId),
        productId: Number(productId),
        userId: Number(userId),
      },
    });

    // The client uses errorPolicy 'all', so GraphQL errors (e.g. missing
    // arguments, product not in shop) come back here instead of throwing.
    if (response?.errors?.length) {
      throw new Error(response.errors.map((e) => e.message).join('; '));
    }

    return response?.data?.ProductEnquiry ?? null;
  } catch (error) {
    console.error('Error adding product enquiry:', error.message || error);
    throw error;
  }
};
