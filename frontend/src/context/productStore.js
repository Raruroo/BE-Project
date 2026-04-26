import { create } from 'zustand';

export const useProductStore = create((set) => ({
  products: [],
  userProducts: [],
  selectedProduct: null,

  setProducts: (products) => set({ products }),
  
  setUserProducts: (userProducts) => set({ userProducts }),
  
  setSelectedProduct: (product) => set({ selectedProduct: product }),
  
  addProduct: (product) => set((state) => ({
    products: [product, ...state.products],
    userProducts: [product, ...state.userProducts],
  })),

  updateProduct: (updatedProduct) => set((state) => ({
    products: state.products.map((p) => p.id === updatedProduct.id ? updatedProduct : p),
    userProducts: state.userProducts.map((p) => p.id === updatedProduct.id ? updatedProduct : p),
  })),

  removeProduct: (productId) => set((state) => ({
    products: state.products.filter((p) => p.id !== productId),
    userProducts: state.userProducts.filter((p) => p.id !== productId),
  })),
}));
