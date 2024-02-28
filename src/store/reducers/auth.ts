import { createSlice, PayloadAction, Slice } from '@reduxjs/toolkit';

interface AuthInterface {
  access_token: string;
  refresh_token: string;
  user: object;
}

const initialState: AuthInterface = {
  access_token: '',
  refresh_token: '',
  user: {},
};

const authSlice: Slice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setAccessToken(state: any, action: PayloadAction<any>): void {
      state.access_token = action.payload;
    },
    setRefreshToken(state: any, action: PayloadAction<any>): void {
      state.refresh_token = action.payload;
    },
    setUser(state: any, action: PayloadAction<any>): void {
      state.user = action.payload;
    },
  },
});

export const { setAccessToken, setRefreshToken, setUser } = authSlice.actions;
export default authSlice.reducer;
