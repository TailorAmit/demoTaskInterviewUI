// src/features/posts/postsActions.js
import axios from "axios";
import {
    fetchProductFailure,
    fetchProductStart,
    fetchProductSuccess

} from "../Slice/ProductSlice";

// ✅ Async action
export const fetchProduct = () => async (dispatch) => {
    try {
        dispatch(fetchProductStart());
        const response = await axios.get("https://jsonplaceholder.typicode.com/posts");
        dispatch(fetchProductSuccess(response.data));
    } catch (error) {
        dispatch(fetchProductFailure(error.message));
    }
};
