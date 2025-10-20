import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface UserProfile {
    id: string;
    email: string;
    name: string;
    avatar: string;
}

interface UserState {
    token: string | null;
    isAuthenticated: boolean;
    profile: UserProfile | null;
    isLoading: boolean;
}

const initialState: UserState = {
    token: null,
    isAuthenticated: false,
    profile: null,
    isLoading: true, 
};

const userSlice = createSlice({
    name: 'user',
    initialState,
    reducers: {
        setLogin: (state, action: PayloadAction<{ token: string; profile: UserProfile }>) => {
            state.token = action.payload.token;
            state.profile = action.payload.profile;
            state.isAuthenticated = true;
            state.isLoading = false;
        },
        setProfile: (state, action: PayloadAction<UserProfile>) => {
            state.profile = action.payload;
        },
        setLogout: (state) => {
            state.token = null;
            state.profile = null;
            state.isAuthenticated = false;
            state.isLoading = false;
        },
        setLoading: (state, action: PayloadAction<boolean>) => {
            state.isLoading = action.payload;
        },
    },
});

export const { setLogin, setProfile, setLogout, setLoading } = userSlice.actions;

export default userSlice.reducer;
