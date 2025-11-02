import { createSlice } from "@reduxjs/toolkit";
const initialValue = {
    _id: "",
    name: "",
    email: "",
    avatar: "",
    mobile: "",
    last_login_date: "",
    role: "",
    verify_email: ""
}

const userSlice = createSlice({
    name: 'user',
    initialState: initialValue,
    reducers: {
        setUserDetails: (state, action) => {
            state._id = action.payload?._id;
            state.name = action.payload?.name;
            state.email = action.payload?.email;
            state.avatar = action.payload?.avatar;
            state.mobile = action.payload?.mobile;
            state.role = action.payload?.role;
            state.verify_email = action.payload?.verify_email;
            state.last_login_date = action.payload?.last_login_date;
            
        },
        updateAvatar : (state, action) => {
            state.avatar = action.payload
        },
        logout: (state, action) => {
            state._id = ""
            state.name = ""
            state.email = ""
            state.avatar = ""
            state.mobile = ""
            state.role = ""
            state.verify_email = ""
            state.last_login_date = ""
        }
    }
})

export const { setUserDetails, logout , updateAvatar } = userSlice.actions

export default userSlice.reducer