import { create } from "zustand";

export const useProductStore = create((set) => ({
  products: [],
  setProducts: (products) => set({ products }),
  createProduct: async (newProduct) => {
    if (!newProduct.name || !newProduct.price || !newProduct.image) {
      return { success: false, message: "All fields are required" };
    }
    try {
      const res = await fetch("/api/products", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(newProduct),
      });
      
      if (!res.ok) {
        throw new Error(`HTTP error! status: ${res.status}`);
      }
      
      const data = await res.json();
      set((state) => ({ products: [...state.products, data.data] }));
      return { success: true, message: "Product created successfully" };
    } catch (error) {
      console.error("Create product error:", error);
      return { success: false, message: "Failed to create product" };
    }
  },
  fetchProducts: async () => {
    console.log(" Starting fetchProducts...");
    try {
      const res = await fetch("/api/products");
      console.log(" Response status:", res.status);
      
      if (!res.ok) {
        throw new Error(`HTTP error! status: ${res.status}`);
      }
      
      const data = await res.json();
      console.log(" Raw API response:", data);
      console.log(" Products array:", data.products);
      
      set({ products: data.products || [] });
    } catch (error) {
      console.error("Fetch products error:", error);
      set({ products: [] });
    }
  },
  deleteProduct: async (pid) => {
    try {
      const res = await fetch(`/api/products/${pid}`, {
        method: "DELETE",
      });

      const data = await res.json();
      if(!data.success) return { success: false, message: data.message}

      set((state) => ({//updates the ui immediately after deletion,without refreshing
        products: state.products.filter((product) => product._id !== pid),
      }));
      return { success: true, message: data.message}
    } catch (error) {
      console.error("Delete product error:", error);
    }
  },
  updateProduct: async (pid, updatedProduct) => {
    try {
      const res = await fetch(`/api/products/${pid}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(updatedProduct),
      });

      const data = await res.json();
      if(!data.success) return { success: false, message: data.message}

      set((state) => ({//updates the ui immediately
        products: state.products.map((product) =>
          product._id === pid ? data.product : product
        ),
      }));
      return { success: true, message: data.message}
    } catch (error) {
      console.error("Update product error:", error);
    }
  }
}));
