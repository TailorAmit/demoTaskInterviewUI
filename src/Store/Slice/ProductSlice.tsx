import { createSlice } from "@reduxjs/toolkit";

const ProductSlice = createSlice({
    name: "posts",
    initialState: {
        items: [],
        loading: false,
        error: null,
    },
    reducers: {
        fetchProductStart: (state) => {
            state.loading = true;
            state.error = null;
        },
        fetchProductSuccess: (state, action) => {
            state.loading = false;
            state.items = action.payload;
        },
        fetchProductFailure: (state, action) => {
            state.loading = false;
            state.error = action.payload;
        },
        clearProducts: (state) => {
            state.items = [];
        },
    },
});

export const {
    fetchProductStart,
    fetchProductSuccess,
    fetchProductFailure,
    clearProducts,
} = ProductSlice.actions;

export default ProductSlice.reducer;
