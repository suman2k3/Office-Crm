import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../services/api';

export const fetchNotifications = createAsyncThunk(
  'notifications/fetchAll',
  async (recipientId, { rejectWithValue }) => {
    try {
      const response = await api.get('/notifications', { params: { recipientId } });
      return response.data;
    } catch (error) {
      return rejectWithValue(error.data || 'Failed to fetch notifications');
    }
  }
);

export const markAllNotificationsRead = createAsyncThunk(
  'notifications/readAll',
  async (recipientId, { rejectWithValue }) => {
    try {
      await api.put(`/notifications/read-all/${recipientId}`);
      return recipientId;
    } catch (error) {
      return rejectWithValue(error.data || 'Failed to clear notifications');
    }
  }
);

const initialState = {
  list: [],
  unreadCount: 0,
  loading: false,
  error: null,
};

const notificationSlice = createSlice({
  name: 'notifications',
  initialState,
  reducers: {
    addLocalNotification: (state, action) => {
      state.list.unshift(action.payload);
      state.unreadCount += 1;
    }
  },
  extraReducers: (builder) => {
    builder
      // Fetch Notifications
      .addCase(fetchNotifications.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchNotifications.fulfilled, (state, action) => {
        state.loading = false;
        state.list = action.payload;
        state.unreadCount = action.payload.filter(n => !n.read).length;
      })
      .addCase(fetchNotifications.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Mark All Read
      .addCase(markAllNotificationsRead.fulfilled, (state) => {
        state.list.forEach(n => {
          n.read = true;
        });
        state.unreadCount = 0;
      });
  }
});

export const { addLocalNotification } = notificationSlice.actions;
export default notificationSlice.reducer;
