import { createSlice } from "@reduxjs/toolkit";

const initialValue = {
    allCategory: [],
    loadingCategory: false,
    service: [],
}
const serviceSlice = createSlice({
    name: 'service',
    initialState: initialValue,
    reducers: {
        setAllCategory: (state, action) => {
            state.allCategory = [...action.payload];
        },
        setLoadingCategory: (state, action) => {
            state.loadingCategory = action.payload;
        }
    }
})

export const { setAllCategory, setLoadingCategory } = serviceSlice.actions;
export default serviceSlice.reducer;