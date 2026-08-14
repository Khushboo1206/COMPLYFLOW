import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  complaintSource: "",
  customerName: "",
  productName: "",
  productStrength: "",
  batchNumber: "",
  manufacturingDate: "",
  expiryDate: "",
  quantityAffected: "",
  complaintType: "",
  complaintDate: "",
  description: "",
  severity: "",
  priority: "",
};

const complaintSlice = createSlice({
  name: "complaint",
  initialState,

  reducers: {
    updateComplaint: (state, action) => {
      const { field, value } = action.payload;
      state[field] = value;
    },

    resetComplaint: () => {
      return initialState;
    },
  },
});

export const { updateComplaint, resetComplaint } =
  complaintSlice.actions;

export default complaintSlice.reducer;