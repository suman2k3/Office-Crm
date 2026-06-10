import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { fetchEmployees, deleteEmployee } from '../../redux/slices/employeesSlice';
import {
  Search,
  Plus,
  Grid,
  List,
  Edit2,
  Trash2,
  Mail,
  Phone,
  Calendar,
  Star,
  UserCheck,
  Building
} from 'lucide-react';

export const EmployeeList = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { list: employees, loading } = useSelector((state) => state.employees);

  const [viewMode, setViewMode] = useState('grid'); // 'grid' or 'list'
  const [searchQuery, setSearchQuery] = useState('');
  const [filterDept, setFilterDept] = useState('all');
  const [filterRole, setFilterRole] = useState('all');

  useEffect(() => {
    dispatch(fetchEmployees());
  }, [dispatch]);

  const handleDelete = (id) => {
    if (window.confirm(`Are you sure you want to delete/archive employee profile: ${id}?`)) {
      dispatch(deleteEmployee(id));
    }
  };

  // Calculations
  const getFilteredEmployees = () => {
    let result = [...employees];
    
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(e => 
        e.firstName.toLowerCase().includes(q) ||
        e.lastName.toLowerCase().includes(q) ||
        e.email.toLowerCase().includes(q) ||
        e.designation.toLowerCase().includes(q)
      );
    }

    if (filterDept !== 'all') {
      result = result.filter(e => e.department === filterDept);
    }

    if (filterRole !== 'all') {
      result = result.filter(e => e.role === filterRole);
    }

    return result;
  };

  const filteredEmployees = getFilteredEmployees();

  // Dynamic selector items
  const uniqueDepartments = Array.from(new Set(employees.map(e => e.department)));
  const uniqueRoles = Array.from(new Set(employees.map(e => e.role)));

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-border-custom pb-4">
        <div>
          <h1 className="font-display text-3xl font-extrabold tracking-tight">Staff Directories</h1>
          <p className="text-sm text-text-muted mt-1">Manage corporate personnel records, configure privileges, and evaluate performances.</p>
        </div>
        
        <Link
          to="/admin/employees/new"
          className="inline-flex items-center justify-center gap-1.5 px-4 py-2 bg-primary text-white text-sm font-semibold rounded-lg hover:bg-primary-hover transition-colors shadow-md shadow-primary/15"
        >
          <Plus size={16} />
          <span>Add New Employee</span>
        </Link>
      </div>

      {/* Advanced Filters */}
      <div className="glass-card p-4 sm:p-5 flex flex-col md:flex-row items-center gap-4 bg-transparent">
        {/* Search */}
        <div className="relative flex-1 w-full">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" size={16} />
          <input
            type="text"
            placeholder="Search staff name, email, designation..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 rounded-lg border border-border-custom text-sm bg-transparent outline-none focus:border-primary"
          />
        </div>

        {/* Dropdowns */}
        <div className="flex flex-wrap items-center gap-2.5 w-full md:w-auto">
          <select
            value={filterDept}
            onChange={(e) => setFilterDept(e.target.value)}
            className="text-sm border border-border-custom bg-transparent rounded-lg px-3 py-2 outline-none focus:border-primary flex-1 sm:flex-initial"
          >
            <option value="all">All Departments</option>
            {uniqueDepartments.map(d => (
              <option key={d} value={d}>{d}</option>
            ))}
          </select>

          <select
            value={filterRole}
            onChange={(e) => setFilterRole(e.target.value)}
            className="text-sm border border-border-custom bg-transparent rounded-lg px-3 py-2 outline-none focus:border-primary flex-1 sm:flex-initial capitalize"
          >
            <option value="all">All Privileges</option>
            {uniqueRoles.map(r => (
              <option key={r} value={r}>{r.replace('-', ' ')}</option>
            ))}
          </select>

          {/* Layout switches */}
          <div className="flex border border-border-custom rounded-lg p-0.5 self-stretch items-center">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-1.5 rounded-md transition-colors ${
                viewMode === 'grid' ? 'bg-primary text-white' : 'text-text-muted hover:text-text-main'
              }`}
            >
              <Grid size={16} />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-1.5 rounded-md transition-colors ${
                viewMode === 'list' ? 'bg-primary text-white' : 'text-text-muted hover:text-text-main'
              }`}
            >
              <List size={16} />
            </button>
          </div>
        </div>
      </div>

      {/* RENDER EMPLOYEE GRID OR LIST */}
      {filteredEmployees.length === 0 ? (
        <div className="glass-card p-12 text-center flex flex-col items-center">
          <Users className="text-text-muted opacity-30 mb-3" size={48} />
          <p className="text-base text-text-muted font-medium">No employees found matching filter criteria.</p>
        </div>
      ) : viewMode === 'grid' ? (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredEmployees.map((emp) => (
            <div key={emp.id} className="glass-card p-5 flex flex-col justify-between glass-card-hover">
              {/* Card Top */}
              <div>
                <div className="flex items-start justify-between gap-2.5">
                  <img
                    src={emp.avatar}
                    alt={emp.firstName}
                    className="h-14 w-14 rounded-full border border-primary/20 object-cover"
                  />
                  <div className="flex flex-col items-end gap-1.5">
                    <span className={`px-2 py-0.5 rounded text-[9px] font-bold uppercase ${
                      emp.status === 'Active'
                        ? 'bg-success/10 text-success'
                        : emp.status === 'On Leave'
                        ? 'bg-warning/10 text-warning'
                        : 'bg-danger/10 text-danger'
                    }`}>
                      {emp.status}
                    </span>
                    <span className="text-[10px] text-text-muted font-mono font-semibold">{emp.id}</span>
                  </div>
                </div>

                <h3 className="font-display font-bold text-lg mt-4 text-text-main">
                  {emp.firstName} {emp.lastName}
                </h3>
                <p className="text-sm text-text-muted font-medium mt-0.5">{emp.designation}</p>

                {/* Meta list details */}
                <div className="space-y-2 text-sm text-text-muted mt-5 border-t border-border-custom/50 pt-4">
                  <p className="flex items-center gap-2">
                    <Building size={14} className="text-primary/70" />
                    <span>{emp.department}</span>
                  </p>
                  <p className="flex items-center gap-2">
                    <Mail size={14} className="text-primary/70" />
                    <span className="truncate">{emp.email}</span>
                  </p>
                  <p className="flex items-center gap-2">
                    <Phone size={14} className="text-primary/70" />
                    <span>{emp.phone}</span>
                  </p>
                </div>
              </div>

              {/* Card Footer Actions */}
              <div className="mt-6 pt-4 border-t border-border-custom/50 flex items-center justify-between">
                <div className="flex items-center gap-1 bg-primary-light/50 dark:bg-primary-dark/20 px-2 py-0.5 rounded-lg border border-primary/5 text-[10px] font-bold">
                  <Star size={10} className="fill-amber-400 text-amber-400" />
                  <span>{emp.performanceRate} Rating</span>
                </div>

                <div className="flex gap-2">
                  <Link
                    to={`/admin/employees/edit/${emp.id}`}
                    className="p-1.5 rounded-md bg-primary-light dark:bg-primary-dark/20 hover:bg-primary hover:text-white transition-colors text-primary"
                    title="Edit Employee"
                  >
                    <Edit2 size={13} />
                  </Link>
                  <button
                    onClick={() => handleDelete(emp.id)}
                    className="p-1.5 rounded-md bg-rose-500/10 hover:bg-rose-500 hover:text-white transition-colors text-rose-500"
                    title="Delete Employee"
                  >
                    <Trash2 size={13} />
                  </button>
                </div>
              </div>

            </div>
          ))}
        </div>
      ) : (
        <div className="glass-card p-5 sm:p-6 flex flex-col">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm border-collapse min-w-[750px]">
              <thead>
                <tr className="border-b border-border-custom text-text-muted font-semibold">
                  <th className="py-2.5">ID</th>
                  <th className="py-2.5">Name</th>
                  <th className="py-2.5">Designation</th>
                  <th className="py-2.5">Department</th>
                  <th className="py-2.5">Email</th>
                  <th className="py-2.5">Status</th>
                  <th className="py-2.5">Rating</th>
                  <th className="py-2.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border-custom/50">
                {filteredEmployees.map((emp) => (
                  <tr key={emp.id} className="hover:bg-primary-light/5 dark:hover:bg-primary-dark/5 transition-colors">
                    <td className="py-3 font-mono font-medium text-text-muted">{emp.id}</td>
                    <td className="py-3 font-semibold text-text-main flex items-center gap-2">
                      <img src={emp.avatar} className="h-6 w-6 rounded-full object-cover" />
                      <span>{emp.firstName} {emp.lastName}</span>
                    </td>
                    <td className="py-3 text-text-muted">{emp.designation}</td>
                    <td className="py-3">{emp.department}</td>
                    <td className="py-3 text-text-muted font-mono">{emp.email}</td>
                    <td className="py-3">
                      <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold uppercase ${
                        emp.status === 'Active'
                          ? 'bg-success/10 text-success'
                          : emp.status === 'On Leave'
                          ? 'bg-warning/10 text-warning'
                          : 'bg-danger/10 text-danger'
                      }`}>
                        {emp.status}
                      </span>
                    </td>
                    <td className="py-3 font-bold text-amber-500 inline-flex items-center gap-0.5">
                      <Star size={12} className="fill-amber-400 text-amber-400" />
                      <span>{emp.performanceRate}</span>
                    </td>
                    <td className="py-3 text-right">
                      <div className="inline-flex gap-2">
                        <Link
                          to={`/admin/employees/edit/${emp.id}`}
                          className="p-1 rounded bg-primary-light dark:bg-primary-dark/20 hover:bg-primary hover:text-white transition-colors text-primary"
                        >
                          <Edit2 size={12} />
                        </Link>
                        <button
                          onClick={() => handleDelete(emp.id)}
                          className="p-1 rounded bg-rose-500/10 hover:bg-rose-500 hover:text-white transition-colors text-rose-500"
                        >
                          <Trash2 size={12} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

    </div>
  );
};

export default EmployeeList;
