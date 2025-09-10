
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

export const createConfiguration = createAsyncThunk(
  "configurations/createConfiguration",
  async ({ configurationId, grid, remark }, { rejectWithValue }) => {
    try {
      const res = await fetch("http://localhost:8080/api/configurations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ configurationId, grid, remark }),
      });

      const data = await res.json();

      if (!res.ok) {
        return rejectWithValue(data.message || "Error creating configuration");
      }

      return data;
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

const configurationSlice = createSlice({
  name: "configurations",
  initialState: {
    loading: false,
    success: false,
    error: null,
  },
  reducers: {
    resetStatus: (state) => {
      state.loading = false;
      state.success = false;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(createConfiguration.pending, (state) => {
        state.loading = true;
        state.success = false;
        state.error = null;
      })
      .addCase(createConfiguration.fulfilled, (state) => {
        state.loading = false;
        state.success = true;
      })
      .addCase(createConfiguration.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Something went wrong";
      });
  },
});

export const { resetStatus } = configurationSlice.actions;
export default configurationSlice.reducer;
