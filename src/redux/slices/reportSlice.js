import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../services/api';

export const fetchReports = createAsyncThunk(
  'reports/fetchAll',
  async (params, { rejectWithValue }) => {
    try {
      const response = await api.get('/reports', { params });
      return response.data;
    } catch (error) {
      return rejectWithValue(error.data || 'Failed to fetch reports');
    }
  }
);

export const submitReport = createAsyncThunk(
  'reports/submit',
  async (reportData, { rejectWithValue }) => {
    try {
      const response = await api.post('/reports', reportData);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.data || 'Failed to submit report');
    }
  }
);

export const fetchAuditLogs = createAsyncThunk(
  'reports/fetchAuditLogs',
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get('/audit-logs');
      return response.data;
    } catch (error) {
      return rejectWithValue(error.data || 'Failed to fetch audit logs');
    }
  }
);

const initialState = {
  list: [],
  auditLogs: [],
  loading: false,
  error: null,
};

const reportSlice = createSlice({
  name: 'reports',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Fetch Reports
      .addCase(fetchReports.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchReports.fulfilled, (state, action) => {
        state.loading = false;
        state.list = action.payload;
      })
      .addCase(fetchReports.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Submit Report
      .addCase(submitReport.fulfilled, (state, action) => {
        state.list.unshift(action.payload);
      })
      // Fetch Audit Logs
      .addCase(fetchAuditLogs.fulfilled, (state, action) => {
        state.auditLogs = action.payload;
      });
  }
});

export default reportSlice.reducer;
