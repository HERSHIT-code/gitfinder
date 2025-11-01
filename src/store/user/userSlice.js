import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";



const initialState = {
    user: null,
    repos: null
}


export const getUserData = createAsyncThunk('userSlice/getUserData',async(user) => {
    const response = await axios.get(`https://api.github.com/users/${user}`)
    return response.data
})


export const getReposData = createAsyncThunk('userSlice/getReposData',async(user) => {
    const response = await axios.get(`https://api.github.com/users/${user}/repos`)
    return response.data
})



const userSlice = createSlice({
    name: 'UserSlice',
    initialState,
    reducers: {
        
    },
    extraReducers : (builder) =>{
         builder.addCase(getUserData.fulfilled, (state,action) => {
                state.user = action.payload
            })
        builder.addCase(getReposData.fulfilled, (state,action) => {
                state.repos = action.payload
            })    
    }
    
        
})



export default userSlice.reducer

