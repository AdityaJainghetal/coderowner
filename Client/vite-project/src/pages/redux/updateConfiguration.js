import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
export const updateRemark = createAsyncThunk(
  "updateRemark/updateRemark",
  async ({ configId, remark }, { rejectWithValue }) => {
    try {
      const res = await fetch(`http://localhost:8080/api/configurations/${configId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ remark }),
      });
      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.message || "Failed to update remark");
      }
      const data = await res.json();
      return data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

const updateRemarkSlice = createSlice({
  name: "updateRemark",
  initialState: {
    loading: false,
    success: false,
    error: null,
  },
  reducers: {
    resetState: (state) => {
      state.loading = false;
      state.success = false;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(updateRemark.pending, (state) => {
        state.loading = true;
        state.success = false;
        state.error = null;
      })
      .addCase(updateRemark.fulfilled, (state) => {
        state.loading = false;
        state.success = true;
        state.error = null;
      })
      .addCase(updateRemark.rejected, (state, action) => {
        state.loading = false;
        state.success = false;
        state.error = action.payload;
      });
  },
});

export const { resetState } = updateRemarkSlice.actions;
export default updateRemarkSlice.reducer;
