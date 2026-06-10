import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../services/api';

export const fetchLeaves = createAsyncThunk(
  'leaves/fetchList',
  async (params, { rejectWithValue }) => {
    try {
      const response = await api.get('/leaves', { params });
      return response.data;
    } catch (error) {
      return rejectWithValue(error.data || 'Failed to fetch leaves list');
    }
  }
);

export const fetchLeaveBalances = createAsyncThunk(
  'leaves/fetchBalances',
  async (employeeId, { rejectWithValue }) => {
    try {
      const response = await api.get(`/leaves/balances/${employeeId}`);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.data || 'Failed to fetch leave balances');
    }
  }
);

export const submitLeave = createAsyncThunk(
  'leaves/submit',
  async (leaveData, { rejectWithValue }) => {
    try {
      const response = await api.post('/leaves', leaveData);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.data || 'Failed to submit leave request');
    }
  }
);

export const processLeave = createAsyncThunk(
  'leaves/process',
  async ({ id, status, comments }, { rejectWithValue }) => {
    try {
      const response = await api.put(`/leaves/${id}`, { status, comments });
      return response.data;
    } catch (error) {
      return rejectWithValue(error.data || 'Failed to process leave request');
    }
  }
);

const initialState = {
  list: [],
  balances: { casual: 0, medical: 0, paid: 0 },
  loading: false,
  error: null,
};

const leavesSlice = createSlice({
  name: 'leaves',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Fetch Leaves List
      .addCase(fetchLeaves.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchLeaves.fulfilled, (state, action) => {
        state.loading = false;
        state.list = action.payload;
      })
      .addCase(fetchLeaves.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Fetch Balances
      .addCase(fetchLeaveBalances.fulfilled, (state, action) => {
        state.balances = action.payload;
      })
      // Submit Leave
      .addCase(submitLeave.fulfilled, (state, action) => {
        state.list.unshift(action.payload);
      })
      // Process Leave
      .addCase(processLeave.fulfilled, (state, action) => {
        const idx = state.list.findIndex(l => l.id === action.payload.id);
        if (idx !== -1) {
          state.list[idx] = action.payload;
        }
      });
  }
});

export default leavesSlice.reducer;
