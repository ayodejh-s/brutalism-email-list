import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface UtilState {
  show: {
    name: string;
    props?: Record<string, any>;
  } | null;
  itemsPerPage: number;
}

const initialState: UtilState = {
  show: null,
  itemsPerPage: 10,
};

export const utilSlice = createSlice({
  name: "util",
  initialState,
  reducers: {
    setShow: (
      state: UtilState,
      action: PayloadAction<{
        name: string;
        props?: Record<string, any>;
      } | null>
    ) => {
      state.show = action.payload;
    },

    updateItemsPerPage: (state: UtilState, action: PayloadAction<number>) => {
      state.itemsPerPage = action.payload;
    },
  },
});

export const { setShow, updateItemsPerPage } = utilSlice.actions;
