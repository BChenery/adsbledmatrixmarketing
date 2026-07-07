type ProductContent = {
  productName: string;
  price: string;
  ordersEmail: string;
  githubUrl: string;
  formEndpoint: string | null;
};

export const product = {
  productName: "[PRODUCT_NAME]",
  price: "[PRICE]",
  ordersEmail: "[ORDERS@DOMAIN — placeholder]",
  githubUrl: "https://github.com/BChenery/adsbledmatrix",
  formEndpoint: process.env.NEXT_PUBLIC_FORM_ENDPOINT ?? null,
} as const satisfies ProductContent;
