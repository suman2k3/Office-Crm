import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../services/api';

export const fetchAttendance = createAsyncThunk(
  'attendance/fetchList',
  async (params, { rejectWithValue }) => {
    try {
      const response = await api.get('/attendance', { params });
      return response.data;
    } catch (error) {
      return rejectWithValue(error.data || 'Failed to fetch attendance');
    }
  }
);

export const clockIn = createAsyncThunk(
  'attendance/clockIn',
  async (clockInData, { rejectWithValue }) => {
    try {
      const response = await api.post('/attendance/clock-in', clockInData);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.data || 'Failed to clock in');
    }
  }
);

export const clockOut = createAsyncThunk(
  'attendance/clockOut',
  async (clockOutData, { rejectWithValue }) => {
    try {
      const response = await api.post('/attendance/clock-out', clockOutData);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.data || 'Failed to clock out');
    }
  }
);

export const fetchAttendanceRequests = createAsyncThunk(
  'attendance/fetchRequests',
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get('/attendance/requests');
      return response.data;
    } catch (error) {
      return rejectWithValue(error.data || 'Failed to fetch attendance requests');
    }
  }
);

export const submitRegularization = createAsyncThunk(
  'attendance/submitRequest',
  async (requestData, { rejectWithValue }) => {
    try {
      const response = await api.post('/attendance/requests', requestData);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.data || 'Failed to submit regularization');
    }
  }
);

export const processRegularization = createAsyncThunk(
  'attendance/processRequest',
  async ({ id, status, comments, approvedBy }, { rejectWithValue }) => {
    try {
      const response = await api.put(`/attendance/requests/${id}`, { status, comments, approvedBy });
      return response.data;
    } catch (error) {
      return rejectWithValue(error.data || 'Failed to process request');
    }
  }
);

const initialState = {
  logs: [],
  requests: [],
  loading: false,
  error: null,
  todayRecord: null
};

const attendanceSlice = createSlice({
  name: 'attendance',
  initialState,
  reducers: {
    clearAttendanceRecord: (state) => {
      state.todayRecord = null;
    }
  },
  extraReducers: (builder) => {
    builder
      // Fetch Logs
      .addCase(fetchAttendance.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchAttendance.fulfilled, (state, action) => {
        state.loading = false;
        state.logs = action.payload;
        
        // Find if there is a record for today
        const todayStr = new Date().toISOString().split('T')[0];
        const todayRec = action.payload.find(l => l.date === todayStr);
        if (todayRec) {
          state.todayRecord = todayRec;
        } else {
          state.todayRecord = null;
        }
      })
      .addCase(fetchAttendance.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Clock In
      .addCase(clockIn.fulfilled, (state, action) => {
        state.todayRecord = action.payload;
        state.logs.push(action.payload);
      })
      // Clock Out
      .addCase(clockOut.fulfilled, (state, action) => {
        state.todayRecord = action.payload;
        const idx = state.logs.findIndex(l => l.id === action.payload.id);
        if (idx !== -1) {
          state.logs[idx] = action.payload;
        }
      })
      // Fetch Requests
      .addCase(fetchAttendanceRequests.fulfilled, (state, action) => {
        state.requests = action.payload;
      })
      // Submit Regularization
      .addCase(submitRegularization.fulfilled, (state, action) => {
        state.requests.push(action.payload);
      })
      // Process Regularization
      .addCase(processRegularization.fulfilled, (state, action) => {
        const idx = state.requests.findIndex(r => r.id === action.payload.id);
        if (idx !== -1) {
          state.requests[idx] = action.payload;
        }
        // reload logs if approved
        if (action.payload.status === 'Approved') {
          // flag list to reload or modify manually in UI
        }
      });
  }
});

export const { clearAttendanceRecord } = attendanceSlice.actions;
export default attendanceSlice.reducer;
