import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";


export const fetchConfigById = createAsyncThunk(
  "configurations/fetchConfigById",
  async (configId, { rejectWithValue }) => {
    try {
      const res = await fetch(`http://localhost:8080/api/configurations/${configId}`);
      const data = await res.json();
      if (!res.ok) {
        return rejectWithValue(data.message || "Error fetching configuration");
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
    config: null,
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchConfigById.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.config = null;
      })
      .addCase(fetchConfigById.fulfilled, (state, action) => {
        state.loading = false;
        state.config = action.payload;
      })
      .addCase(fetchConfigById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Something went wrong";
      });
  },
});

export default configurationSlice.reducer;
