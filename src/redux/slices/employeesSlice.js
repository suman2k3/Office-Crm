import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../services/api';

export const fetchEmployees = createAsyncThunk(
  'employees/fetchAll',
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get('/employees');
      return response.data;
    } catch (error) {
      return rejectWithValue(error.data || 'Failed to fetch employees');
    }
  }
);

export const createEmployee = createAsyncThunk(
  'employees/create',
  async (empData, { rejectWithValue }) => {
    try {
      const response = await api.post('/employees', empData);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.data || 'Failed to create employee');
    }
  }
);

export const updateEmployee = createAsyncThunk(
  'employees/update',
  async ({ id, data }, { rejectWithValue }) => {
    try {
      const response = await api.put(`/employees/${id}`, data);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.data || 'Failed to update employee');
    }
  }
);

export const deleteEmployee = createAsyncThunk(
  'employees/delete',
  async (id, { rejectWithValue }) => {
    try {
      await api.delete(`/employees/${id}`);
      return id;
    } catch (error) {
      return rejectWithValue(error.data || 'Failed to delete employee');
    }
  }
);

export const fetchDepartments = createAsyncThunk(
  'departments/fetchAll',
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get('/departments');
      return response.data;
    } catch (error) {
      return rejectWithValue(error.data || 'Failed to fetch departments');
    }
  }
);

export const createDepartment = createAsyncThunk(
  'departments/create',
  async (deptData, { rejectWithValue }) => {
    try {
      const response = await api.post('/departments', deptData);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.data || 'Failed to create department');
    }
  }
);

const initialState = {
  list: [],
  departments: [],
  loading: false,
  error: null,
};

const employeesSlice = createSlice({
  name: 'employees',
  initialState,
  reducers: {
    clearEmployeeError: (state) => {
      state.error = null;
    }
  },
  extraReducers: (builder) => {
    builder
      // Fetch Employees
      .addCase(fetchEmployees.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchEmployees.fulfilled, (state, action) => {
        state.loading = false;
        state.list = action.payload;
      })
      .addCase(fetchEmployees.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Create Employee
      .addCase(createEmployee.fulfilled, (state, action) => {
        state.list.push(action.payload);
      })
      // Update Employee
      .addCase(updateEmployee.fulfilled, (state, action) => {
        const idx = state.list.findIndex(e => e.id === action.payload.id);
        if (idx !== -1) {
          state.list[idx] = action.payload;
        }
      })
      // Delete Employee
      .addCase(deleteEmployee.fulfilled, (state, action) => {
        state.list = state.list.filter(e => e.id !== action.payload);
      })
      // Fetch Departments
      .addCase(fetchDepartments.fulfilled, (state, action) => {
        state.departments = action.payload;
      })
      // Create Department
      .addCase(createDepartment.fulfilled, (state, action) => {
        state.departments.push(action.payload);
      });
  }
});

export const { clearEmployeeError } = employeesSlice.actions;
export default employeesSlice.reducer;
