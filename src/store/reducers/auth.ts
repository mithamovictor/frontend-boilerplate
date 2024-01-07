import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface AuthInterface {
  accessToken: string;
}

const initialState: AuthInterface = {
  accessToken: ''
}

const authSlice= createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setAccessToken(state, action: PayloadAction<string>) {
      state.accessToken = action.payload;
    }
  }
})

export const { setAccessToken } = authSlice.actions;
export default authSlice.reducer;
