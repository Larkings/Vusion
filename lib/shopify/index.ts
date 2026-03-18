import type {
  ShopifyApiResponse,
  ShopifyCart,
  ShopifyCollection,
  ShopifyProduct,
} from "./types";
import {
  GET_ALL_PRODUCTS,
  GET_COLLECTION_BY_HANDLE,
  GET_PRODUCT_BY_HANDLE,
  CREATE_CART,
  ADD_TO_CART,
  REMOVE_FROM_CART,
} from "./queries";

const SHOPIFY_STORE_DOMAIN = "vusionaudio.myshopify.com";
const SHOPIFY_API_VERSION = "2024-01";
const SHOPIFY_STOREFRONT_ENDPOINT = `https://${SHOPIFY_STORE_DOMAIN}/api/${SHOPIFY_API_VERSION}/graphql.json`;

// Token is set via environment variable — add SHOPIFY_STOREFRONT_ACCESS_TOKEN to .env.local
const SHOPIFY_STOREFRONT_ACCESS_TOKEN =
  process.env.SHOPIFY_STOREFRONT_ACCESS_TOKEN ?? "";

// ─── Core fetch wrapper ────────────────────────────────────────────────────

async function shopifyFetch<T>(
  query: string,
  variables?: Record<string, unknown>
): Promise<T> {
  const response = await fetch(SHOPIFY_STOREFRONT_ENDPOINT, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-Shopify-Storefront-Access-Token": SHOPIFY_STOREFRONT_ACCESS_TOKEN,
    },
    body: JSON.stringify({ query, variables }),
    next: { revalidate: 60 }, // ISR: revalidate every 60 seconds
  });

  if (!response.ok) {
    throw new Error(`Shopify API error: ${response.status} ${response.statusText}`);
  }

  const json: ShopifyApiResponse<T> = await response.json();

  if (json.errors?.length) {
    throw new Error(
      `Shopify GraphQL error: ${json.errors.map((e) => e.message).join(", ")}`
    );
  }

  return json.data;
}

// ─── Product helpers ───────────────────────────────────────────────────────

export async function getProductByHandle(
  handle: string
): Promise<ShopifyProduct | null> {
  const data = await shopifyFetch<{ product: ShopifyProduct | null }>(
    GET_PRODUCT_BY_HANDLE,
    { handle }
  );
  return data.product;
}

export async function getAllProducts(
  first = 20
): Promise<ShopifyProduct[]> {
  const data = await shopifyFetch<{
    products: { edges: Array<{ node: ShopifyProduct }> };
  }>(GET_ALL_PRODUCTS, { first });
  return data.products.edges.map((e) => e.node);
}

// ─── Collection helpers ────────────────────────────────────────────────────

export async function getCollectionByHandle(
  handle: string,
  first = 20
): Promise<ShopifyCollection | null> {
  const data = await shopifyFetch<{ collection: ShopifyCollection | null }>(
    GET_COLLECTION_BY_HANDLE,
    { handle, first }
  );
  return data.collection;
}

// ─── Cart helpers ──────────────────────────────────────────────────────────

export async function createCart(
  lines?: Array<{ merchandiseId: string; quantity: number }>
): Promise<ShopifyCart> {
  const data = await shopifyFetch<{ cartCreate: { cart: ShopifyCart } }>(
    CREATE_CART,
    { lines }
  );
  return data.cartCreate.cart;
}

export async function addToCart(
  cartId: string,
  lines: Array<{ merchandiseId: string; quantity: number }>
): Promise<{ id: string; totalQuantity: number; checkoutUrl: string }> {
  const data = await shopifyFetch<{
    cartLinesAdd: { cart: { id: string; totalQuantity: number; checkoutUrl: string } };
  }>(ADD_TO_CART, { cartId, lines });
  return data.cartLinesAdd.cart;
}

export async function removeFromCart(
  cartId: string,
  lineIds: string[]
): Promise<{ id: string; totalQuantity: number; checkoutUrl: string }> {
  const data = await shopifyFetch<{
    cartLinesRemove: { cart: { id: string; totalQuantity: number; checkoutUrl: string } };
  }>(REMOVE_FROM_CART, { cartId, lineIds });
  return data.cartLinesRemove.cart;
}
