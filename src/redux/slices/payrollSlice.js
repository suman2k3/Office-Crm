import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../services/api';

export const fetchPayroll = createAsyncThunk(
  'payroll/fetchList',
  async (params, { rejectWithValue }) => {
    try {
      const response = await api.get('/payroll', { params });
      return response.data;
    } catch (error) {
      return rejectWithValue(error.data || 'Failed to fetch payroll');
    }
  }
);

export const generatePayroll = createAsyncThunk(
  'payroll/generate',
  async (payrollData, { rejectWithValue }) => {
    try {
      const response = await api.post('/payroll/generate', payrollData);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.data || 'Failed to generate payroll');
    }
  }
);

const initialState = {
  list: [],
  loading: false,
  error: null,
};

const payrollSlice = createSlice({
  name: 'payroll',
  initialState,
  reducers: {
    clearPayrollError: (state) => {
      state.error = null;
    }
  },
  extraReducers: (builder) => {
    builder
      // Fetch Payroll
      .addCase(fetchPayroll.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchPayroll.fulfilled, (state, action) => {
        state.loading = false;
        state.list = action.payload;
      })
      .addCase(fetchPayroll.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Generate Payroll
      .addCase(generatePayroll.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(generatePayroll.fulfilled, (state, action) => {
        state.loading = false;
        // merge/reload logs
        state.list = [...action.payload.records, ...state.list];
      })
      .addCase(generatePayroll.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.message || 'Failed to generate payroll';
      });
  }
});

export const { clearPayrollError } = payrollSlice.actions;
export default payrollSlice.reducer;
