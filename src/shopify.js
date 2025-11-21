// /shopify.js

export async function shopifyFetch(query, variables = {}) {
  const endpoint = `https://${
    import.meta.env.VITE_SHOPIFY_STORE_DOMAIN
  }/api/2024-07/graphql.json`;

  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Shopify-Storefront-Access-Token": import.meta.env
          .VITE_SHOPIFY_STOREFRONT_TOKEN,
      },
      body: JSON.stringify({ query, variables }),
    });

    if (!response.ok) {
      const errorBody = await response.text();
      throw new Error(
        `HTTP Error: Status ${
          response.status
        }. Response Body: ${errorBody.substring(0, 100)}...`
      );
    }

    const data = await response.json();

    if (data.errors) {
      const errorMessages = data.errors
        .map((error) => error.message)
        .join("; ");
      console.error("Shopify GraphQL Errors:", data.errors);
      throw new Error(`GraphQL Error(s): ${errorMessages}`);
    }

    return data;
  } catch (error) {
    console.error("Shopify Fetch Utility Error:", error);
    throw error;
  }
}
