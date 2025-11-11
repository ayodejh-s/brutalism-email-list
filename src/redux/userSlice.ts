// import { User } from "@/services/user/interface";
import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { User } from "../services/user/interface";

export interface UserState {
  user: User | null;
}

const initialState: UserState = {
  user: null,
};

export const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    setUser: (state: UserState, action: PayloadAction<User>) => {
      state.user = action.payload;
    },
  },
});

export const { setUser } = userSlice.actions;
