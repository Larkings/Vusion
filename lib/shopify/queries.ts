// ─── Reusable GraphQL fragments ────────────────────────────────────────────

const IMAGE_FRAGMENT = `
  fragment ImageFields on Image {
    url
    altText
    width
    height
  }
`;

const MONEY_FRAGMENT = `
  fragment MoneyFields on MoneyV2 {
    amount
    currencyCode
  }
`;

const PRODUCT_CARD_FRAGMENT = `
  ${IMAGE_FRAGMENT}
  ${MONEY_FRAGMENT}
  fragment ProductCard on Product {
    id
    handle
    title
    vendor
    productType
    tags
    featuredImage {
      ...ImageFields
    }
    priceRange {
      minVariantPrice { ...MoneyFields }
      maxVariantPrice { ...MoneyFields }
    }
  }
`;

// ─── Product queries ───────────────────────────────────────────────────────

export const GET_PRODUCT_BY_HANDLE = `
  ${IMAGE_FRAGMENT}
  ${MONEY_FRAGMENT}
  ${PRODUCT_CARD_FRAGMENT}
  query GetProductByHandle($handle: String!) {
    product(handle: $handle) {
      ...ProductCard
      description
      descriptionHtml
      images(first: 10) {
        edges { node { ...ImageFields } }
      }
      seo {
        title
        description
      }
      variants(first: 20) {
        edges {
          node {
            id
            title
            availableForSale
            price { ...MoneyFields }
            compareAtPrice { ...MoneyFields }
            selectedOptions { name value }
          }
        }
      }
    }
  }
`;

// ─── Collection queries ────────────────────────────────────────────────────

export const GET_COLLECTION_BY_HANDLE = `
  ${PRODUCT_CARD_FRAGMENT}
  query GetCollectionByHandle($handle: String!, $first: Int = 20) {
    collection(handle: $handle) {
      id
      handle
      title
      description
      image {
        url
        altText
        width
        height
      }
      products(first: $first) {
        edges { node { ...ProductCard } }
      }
    }
  }
`;

export const GET_ALL_PRODUCTS = `
  ${PRODUCT_CARD_FRAGMENT}
  query GetAllProducts($first: Int = 20) {
    products(first: $first) {
      edges { node { ...ProductCard } }
    }
  }
`;

// ─── Cart mutations ────────────────────────────────────────────────────────

export const CREATE_CART = `
  mutation CreateCart($lines: [CartLineInput!]) {
    cartCreate(input: { lines: $lines }) {
      cart {
        id
        checkoutUrl
        totalQuantity
        cost {
          subtotalAmount { amount currencyCode }
          totalAmount { amount currencyCode }
        }
        lines(first: 20) {
          edges {
            node {
              id
              quantity
              merchandise {
                ... on ProductVariant {
                  id
                  title
                  price { amount currencyCode }
                  product { id handle title featuredImage { url altText width height } }
                }
              }
            }
          }
        }
      }
    }
  }
`;

export const ADD_TO_CART = `
  mutation AddToCart($cartId: ID!, $lines: [CartLineInput!]!) {
    cartLinesAdd(cartId: $cartId, lines: $lines) {
      cart { id totalQuantity checkoutUrl }
    }
  }
`;

export const REMOVE_FROM_CART = `
  mutation RemoveFromCart($cartId: ID!, $lineIds: [ID!]!) {
    cartLinesRemove(cartId: $cartId, lineIds: $lineIds) {
      cart { id totalQuantity checkoutUrl }
    }
  }
`;
