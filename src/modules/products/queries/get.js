import client, { gql } from '../../../utils/apolloClient.js';

export const GET_PRODUCTS = gql`
  query GetProducts($filter: productfilter) {
  products(filter: $filter) {
    id
    number
    name
    
    wishList {
      like
    }
    isAddedToCart {
      inCart
    }
    Specifications {
      specification
      value
      type
      options
    }
    Varients {
      varientId
      productId
    }
    quantity {
      quantity
    }
    spec {
      SpecificationMastername
      value {
        varientId
        products {
          productId
          value
          qty
        }
      }
    }
    specification
    addedon
    barcode
    category
    categoryId
    description
    hsnCode
    howToUse
    dnp
    discount
    featureImage
    productImage {
      id
      image
      productId
    }
    isOnline
    lastUpdate
    localName
    mastercategory
    noStock
    minStock
    offerends
    otherInformation
    prize
    productCategoryId
    productId
    publish
    tax
    viewPrice
    views
    shopId
    seoKeyword
    variantOf
    variantOptions {
      name
      options {
        productId
        value
      }
    }    
    stockStatus {
      totalQty
      hasVariants
    }
    isCombo
    isPromotional
    isBestSeller
  }
}
`;

export const GET_ALL_PRODUCTS = gql`
  query GetProducts($filter: productfilter) {
  products(filter: $filter) {
    id
    number
    name
    localName
    hsnCode
    tax
    prize
    dnp
    noStock
    minStock
    description
    seoKeyword
    howToUse
    otherInformation
    shopId
    featureImage
    mastercategory
    category
    categoryId
    publish
    viewPrice
    discount
    offerends
    views
    isOnline
    productId
    productCategoryId
    barcode
    lastUpdate
    addedon
    wishList {
      like
    }
    isAddedToCart {
      inCart
    }
    specification
    variantOf
    stockStatus {
      totalQty
      hasVariants
    }
    isCombo
    isPromotional
    isBestSeller
  }
}
`;

// Accepts true/false, 1/0 or "true"/"false"; null/undefined/'' means "not set".
const toBoolean = (value) => {
  if (value === null || value === undefined || value === '') return null;
  return value === true || value === 1 || value === 'true' || value === '1';
};

// Adds isPromotional / isBestSeller to the GraphQL filter only when they are set.
const applyFlagFilters = (filter, isPromotional, isBestSeller) => {
  const promotional = toBoolean(isPromotional);
  const bestSeller = toBoolean(isBestSeller);
  if (promotional !== null) {
    filter.isPromotional = promotional;
  }
  if (bestSeller !== null) {
    filter.isBestSeller = bestSeller;
  }
};

export const fetchallProducts = async (shopId, start = null, userId = null, end = null, isPromotional = null, isBestSeller = null) => {
  const variables = { filter: {} };
  applyFlagFilters(variables.filter, isPromotional, isBestSeller);
  if (shopId) {
    variables.filter.shopId = Number(shopId);
  }
  if (userId) {
    variables.filter.userId = Number(userId);
  }
  if (start) {
    variables.filter.start = Number(start);
  }
  if (end) {
    variables.filter.end = Number(end);
  }
  try {
    const response = await client.query({
      query: GET_ALL_PRODUCTS,
      variables,
    });
    return response?.data?.products ?? [];
  } catch (error) {
    console.error("Failed to fetch products:", error.message || error);
    return [];
  }
};

export const fetchProducts = async ({ shopId = null, productId = null, categoryId = null, masterCategoryId = null, start = null, userId = null, end = null, byProductId = false, isPromotional = null, isBestSeller = null }) => {
  const variables = { filter: {} };
  applyFlagFilters(variables.filter, isPromotional, isBestSeller);

  if (shopId) {
    variables.filter.shopId = Number(shopId);
  }

  if (categoryId) {
    variables.filter.categoryId = Number(categoryId);
  }

  if (masterCategoryId) {
    variables.filter.masterCategoryId = Number(masterCategoryId);
  }

  if (start) {
    variables.filter.start = Number(start);
  }

  if (end) {
    variables.filter.end = Number(end);
  }

  if (userId) {
    variables.filter.userId = Number(userId);
  }

  if (productId) {
    if (byProductId) {
      variables.filter.productId = Number(productId);
    } else {
      variables.filter.id = Number(productId);
    }
  } else if (shopId) {
    variables.filter.shopId = Number(shopId);
  } else {
    console.error("Either shopId or productId must be provided");
    return [];
  }

  if (!variables.filter.shopId && !variables.filter.id && !variables.filter.productId) {
    console.error("Please provide valid shopId or productId");
    return [];
  }

  try {
    const response = await client.query({
      query: GET_PRODUCTS,
      variables,
    });

    return productId ? response?.data?.products?.[0] : response?.data?.products ?? [];
  } catch (error) {
    console.error("Failed to fetch products:", error.message || error);
    return productId ? null : [];
  }
};