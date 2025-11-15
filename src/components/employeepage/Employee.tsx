"use client";
import React, { useState, useRef } from 'react';
import { Search, Download, Upload, UserPlus, Filter, Archive, CheckSquare, ChevronLeft, ChevronRight, SquarePen, Trash2, QrCode, Edit2 } from 'lucide-react';
import AddEmployeeDialog from '@/components/employeepage/AddEmployeeDialog';
import EditEmployeeDialog from '@/components/employeepage/EditEmployeeDialog';
import DeleteEmployeeDialog from '@/components/employeepage/DeleteEmployeeDialog';
import QRCodeDialog from '@/components/employeepage/QRCodeDialog';
import EmployeeDetailsDialog from '@/components/employeepage/EmployeeDetailsDialog';

interface Employee {
  id: string;
  name: string;
  email: string;
  phone: string;
  department: string;
  shift: string;
  foodType: string;
  mealTypes: string[];
  benefit: string;
  archived?: boolean;
}

interface EmployeeForm {
  name: string;
  employeeId: string;
  email: string;
  phone: string;
  department: string;
  shift: string;
  foodType: string;
  benefit: string;
  mealTypes: string[];
}

const EmployeeManagement = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDept, setSelectedDept] = useState('All Departments');
  const [selectedShift, setSelectedShift] = useState('All Shifts');
  const [selectedFoodType, setSelectedFoodType] = useState('All Types');
  const [selectedEmployees, setSelectedEmployees] = useState<string[]>([]);
  const [showArchived, setShowArchived] = useState(false);
  const [qrDialogOpen, setQrDialogOpen] = useState(false);
  const [addEmployeeDialogOpen, setAddEmployeeDialogOpen] = useState(false);
  const [editEmployeeDialogOpen, setEditEmployeeDialogOpen] = useState(false);
  const [employeeDetailsDialogOpen, setEmployeeDetailsDialogOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [selectedEmployee, setSelectedEmployee] = useState<Employee | null>(null);
  const [selectedEmployeeDetails, setSelectedEmployeeDetails] = useState<Employee | null>(null);
  const [archiveMessage, setArchiveMessage] = useState<{show: boolean; message: string; employeeName: string}>({show: false, message: '', employeeName: ''});
  const [deleteMessage, setDeleteMessage] = useState<{show: boolean; message: string; employeeName: string}>({show: false, message: '', employeeName: ''});
  const [bulkAction, setBulkAction] = useState<{show: boolean; count: number}>({show: false, count: 0});
  const [successMessage, setSuccessMessage] = useState<{show: boolean; message: string; employeeName: string}>({show: false, message: '', employeeName: ''});
  
  const [currentPage, setCurrentPage] = useState(1);
  const [employeesPerPage] = useState(5);
  
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [newEmployee, setNewEmployee] = useState<EmployeeForm>({
    name: '',
    employeeId: '',
    email: '',
    phone: '',
    department: '',
    shift: 'morning',
    foodType: 'Vegetarian',
    benefit: 'Subsidized',
    mealTypes: ['breakfast']
  });

  const [editEmployee, setEditEmployee] = useState<EmployeeForm>({
    name: '',
    employeeId: '',
    email: '',
    phone: '',
    department: '',
    shift: 'morning',
    foodType: 'Vegetarian',
    benefit: 'Subsidized',
    mealTypes: ['breakfast']
  });

  const [employees, setEmployees] = useState<Employee[]>([
    {
      id: 'EMP001',
      name: 'Rajesh Kumar',
      email: 'rajesh.kumar@company.com',
      phone: '+91 9876543210',
      department: 'Engineering',
      shift: 'morning',
      foodType: 'Veg',
      mealTypes: ['breakfast', 'lunch', 'snacks'],
      benefit: 'subsidized',
      archived: false
    },
    {
      id: 'EMP002',
      name: 'Priya Sharma',
      email: 'priya.sharma@company.com',
      phone: '+91 9876543211',
      department: 'Marketing',
      shift: 'morning',
      foodType: 'Non-Veg',
      mealTypes: ['breakfast', 'lunch'],
      benefit: 'free',
      archived: false
    },
    {
      id: 'EMP003',
      name: 'Amit Patel',
      email: 'amit.patel@company.com',
      phone: '+91 9876543212',
      department: 'HR',
      shift: 'afternoon',
      foodType: 'Veg',
      mealTypes: ['lunch', 'snacks', 'dinner'],
      benefit: 'subsidized',
      archived: false
    },
    {
      id: 'EMP004',
      name: 'Sneha Reddy',
      email: 'sneha.reddy@company.com',
      phone: '+91 9876543213',
      department: 'Finance',
      shift: 'morning',
      foodType: 'Non-Veg',
      mealTypes: ['breakfast', 'lunch', 'snacks'],
      benefit: 'free',
      archived: false
    },
    {
      id: 'EMP005',
      name: 'Vikram Singh',
      email: 'vikram.singh@company.com',
      phone: '+91 9876543214',
      department: 'Engineering',
      shift: 'night',
      foodType: 'Veg',
      mealTypes: ['dinner', 'snacks'],
      benefit: 'subsidized',
      archived: false
    },
    {
      id: 'EMP006',
      name: 'Anjali Desai',
      email: 'anjali.desai@company.com',
      phone: '+91 9876543215',
      department: 'Sales',
      shift: 'morning',
      foodType: 'Veg',
      mealTypes: ['lunch'],
      benefit: 'paid',
      archived: false
    }
  ]);

  // Filtering and pagination logic
  const filteredEmployees = employees.filter(emp => {
    if (!showArchived && emp.archived) return false;
    if (showArchived && !emp.archived) return false;
    
    const matchesSearch = searchTerm === '' || 
      emp.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
      emp.id.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesDept = selectedDept === 'All Departments' || emp.department === selectedDept;
    const matchesShift = selectedShift === 'All Shifts' || emp.shift === selectedShift.toLowerCase();
    const matchesFoodType = selectedFoodType === 'All Types' || emp.foodType === selectedFoodType;
    
    return matchesSearch && matchesDept && matchesShift && matchesFoodType;
  });

  const indexOfLastEmployee = currentPage * employeesPerPage;
  const indexOfFirstEmployee = indexOfLastEmployee - employeesPerPage;
  const currentEmployees = filteredEmployees.slice(indexOfFirstEmployee, indexOfLastEmployee);
  const totalPages = Math.ceil(filteredEmployees.length / employeesPerPage);

  const paginate = (pageNumber: number) => setCurrentPage(pageNumber);

  const toggleArchived = () => {
    setShowArchived(!showArchived);
    setCurrentPage(1);
  };

  // Employee actions
  const handleAddEmployee = () => {
    if (!newEmployee.name || !newEmployee.employeeId || !newEmployee.email || !newEmployee.department) {
      alert('Please fill in all required fields');
      return;
    }

    if (employees.some(emp => emp.id === newEmployee.employeeId)) {
      alert('Employee ID already exists. Please use a different ID.');
      return;
    }

    const newEmp: Employee = {
      id: newEmployee.employeeId,
      name: newEmployee.name,
      email: newEmployee.email,
      phone: newEmployee.phone,
      department: newEmployee.department,
      shift: newEmployee.shift,
      foodType: newEmployee.foodType === 'Vegetarian' ? 'Veg' : 'Non-Veg',
      mealTypes: newEmployee.mealTypes,
      benefit: newEmployee.benefit.toLowerCase(),
      archived: false
    };

    setEmployees(prev => [...prev, newEmp]);
    setAddEmployeeDialogOpen(false);
    
    setSuccessMessage({
      show: true,
      message: 'Employee Added',
      employeeName: `${newEmp.name} has been added successfully`
    });

    setTimeout(() => {
      setSuccessMessage({ show: false, message: '', employeeName: '' });
    }, 3000);
    
    resetNewEmployeeForm();
  };

  const resetNewEmployeeForm = () => {
    setNewEmployee({
      name: '',
      employeeId: '',
      email: '',
      phone: '',
      department: '',
      shift: 'morning',
      foodType: 'Vegetarian',
      benefit: 'Subsidized',
      mealTypes: ['breakfast']
    });
  };

  const handleEditClick = (emp: Employee) => {
    setSelectedEmployee(emp);
    setEditEmployee({
      name: emp.name,
      employeeId: emp.id,
      email: emp.email,
      phone: emp.phone,
      department: emp.department,
      shift: emp.shift,
      foodType: emp.foodType === 'Veg' ? 'Vegetarian' : 'Non-Vegetarian',
      benefit: emp.benefit.charAt(0).toUpperCase() + emp.benefit.slice(1),
      mealTypes: emp.mealTypes
    });
    setEditEmployeeDialogOpen(true);
  };

  const handleUpdateEmployee = () => {
    if (!selectedEmployee || !editEmployee.name || !editEmployee.employeeId || !editEmployee.email || !editEmployee.department) {
      alert('Please fill in all required fields');
      return;
    }

    if (employees.some(emp => emp.id === editEmployee.employeeId && emp.id !== selectedEmployee.id)) {
      alert('Employee ID already exists. Please use a different ID.');
      return;
    }

    setEmployees(prev => prev.map(emp => 
      emp.id === selectedEmployee.id 
        ? {
            ...emp,
            id: editEmployee.employeeId,
            name: editEmployee.name,
            email: editEmployee.email,
            phone: editEmployee.phone,
            department: editEmployee.department,
            shift: editEmployee.shift,
            foodType: editEmployee.foodType === 'Vegetarian' ? 'Veg' : 'Non-Veg',
            mealTypes: editEmployee.mealTypes,
            benefit: editEmployee.benefit.toLowerCase()
          }
        : emp
    ));

    setSuccessMessage({
      show: true,
      message: 'Employee Updated',
      employeeName: `${editEmployee.name} has been updated successfully`
    });

    setTimeout(() => {
      setSuccessMessage({ show: false, message: '', employeeName: '' });
    }, 3000);

    setEditEmployeeDialogOpen(false);
    setSelectedEmployee(null);
  };

  const handleArchiveEmployee = (emp: Employee) => {
    setEmployees(prev => prev.map(employee => 
      employee.id === emp.id ? { ...employee, archived: true } : employee
    ));
    
    setArchiveMessage({
      show: true,
      message: 'Employee Archived',
      employeeName: `${emp.name} has been archived`
    });

    setTimeout(() => {
      setArchiveMessage({ show: false, message: '', employeeName: '' });
    }, 3000);
  };

  const handleDeleteEmployee = () => {
    if (!selectedEmployee) return;

    setEmployees(prev => prev.filter(emp => emp.id !== selectedEmployee.id));
    
    setDeleteMessage({
      show: true,
      message: 'Employee Deleted',
      employeeName: `${selectedEmployee.name} has been deleted permanently`
    });

    setTimeout(() => {
      setDeleteMessage({ show: false, message: '', employeeName: '' });
    }, 3000);

    setDeleteDialogOpen(false);
    setSelectedEmployee(null);
  };

  const handleViewEmployeeDetails = (emp: Employee) => {
    setSelectedEmployeeDetails(emp);
    setEmployeeDetailsDialogOpen(true);
  };

  const handleQRCodeClick = (emp: Employee) => {
    setSelectedEmployee(emp);
    setQrDialogOpen(true);
  };

  const handleDeleteClick = (emp: Employee) => {
    setSelectedEmployee(emp);
    setDeleteDialogOpen(true);
  };

  // Meal type handlers
  const handleMealTypeChange = (mealType: string, isChecked: boolean) => {
    setNewEmployee(prev => ({
      ...prev,
      mealTypes: isChecked 
        ? [...prev.mealTypes, mealType]
        : prev.mealTypes.filter(m => m !== mealType)
    }));
  };

  const handleEditMealTypeChange = (mealType: string, isChecked: boolean) => {
    setEditEmployee(prev => ({
      ...prev,
      mealTypes: isChecked 
        ? [...prev.mealTypes, mealType]
        : prev.mealTypes.filter(m => m !== mealType)
    }));
  };

  // Selection handlers
  const toggleSelectAll = () => {
    if (selectedEmployees.length === currentEmployees.length) {
      setSelectedEmployees([]);
      setBulkAction({ show: false, count: 0 });
    } else {
      const allEmployeeIds = currentEmployees.map(emp => emp.id);
      setSelectedEmployees(allEmployeeIds);
      setBulkAction({ show: true, count: allEmployeeIds.length });
    }
  };

  const toggleSelectEmployee = (id: string) => {
    setSelectedEmployees(prev => {
      const newSelected = prev.includes(id) 
        ? prev.filter(empId => empId !== id)
        : [...prev, id];
      
      if (newSelected.length > 0) {
        setBulkAction({ show: true, count: newSelected.length });
      } else {
        setBulkAction({ show: false, count: 0 });
      }
      
      return newSelected;
    });
  };

  const clearSelection = () => {
    setSelectedEmployees([]);
    setBulkAction({ show: false, count: 0 });
  };

  // Bulk actions
  const handleMarkAsVeg = () => {
    setEmployees(prev => prev.map(emp => 
      selectedEmployees.includes(emp.id) ? { ...emp, foodType: 'Veg' } : emp
    ));
    clearSelection();
  };

  const handleMarkAsNonVeg = () => {
    setEmployees(prev => prev.map(emp => 
      selectedEmployees.includes(emp.id) ? { ...emp, foodType: 'Non-Veg' } : emp
    ));
    clearSelection();
  };

  // Export/Import functions
  const exportToCSV = (format: 'csv' | 'xlsx' | 'txt' = 'csv') => {
    const headers = ['Employee ID', 'Name', 'Email', 'Phone', 'Department', 'Shift', 'Food Type', 'Meal Types', 'Benefit'];
    const csvData = employees.map(emp => [
      emp.id,
      emp.name,
      emp.email,
      emp.phone,
      emp.department,
      emp.shift,
      emp.foodType,
      emp.mealTypes.join('; '),
      emp.benefit
    ]);

    const csvContent = [
      headers.join(','),
      ...csvData.map(row => row.map(cell => `"${cell}"`).join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    
    const extensions = {
      csv: 'csv',
      xlsx: 'xlsx',
      txt: 'txt'
    };
    
    link.setAttribute('download', `employees_${new Date().toISOString().split('T')[0]}.${extensions[format]}`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleImportCSV = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      const text = e.target?.result as string;
      const rows = text.split('\n').map(row => row.split(',').map(cell => cell.replace(/^"|"$/g, '').trim()));
      
      const headers = rows[0];
      const newEmployees: Employee[] = [];

      for (let i = 1; i < rows.length; i++) {
        if (rows[i].length < headers.length) continue;
        
        const emp: Employee = {
          id: rows[i][0],
          name: rows[i][1],
          email: rows[i][2],
          phone: rows[i][3] || '',
          department: rows[i][4],
          shift: rows[i][5],
          foodType: rows[i][6],
          mealTypes: rows[i][7].split(';').map(m => m.trim()).filter(m => m),
          benefit: rows[i][8],
          archived: false
        };
        newEmployees.push(emp);
      }

      setEmployees(prev => [...prev, ...newEmployees]);
      alert(`Successfully imported ${newEmployees.length} employees!`);
    };
    reader.readAsText(file);
    
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-6 lg:p-8">
      <input
        ref={fileInputRef}
        type="file"
        accept=".csv"
        onChange={handleImportCSV}
        className="hidden"
      />

      {/* Messages */}
      {archiveMessage.show && (
        <div className="fixed bottom-4 right-4 bg-gray-100 border border-gray-400 text-gray-700 px-4 py-3 rounded-lg shadow-lg z-50 max-w-sm">
          <div className="font-bold">{archiveMessage.message}</div>
          <div className="text-sm">{archiveMessage.employeeName}</div>
        </div>
      )}

      {deleteMessage.show && (
        <div className="fixed bottom-4 right-4 bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg shadow-lg z-50 max-w-sm">
          <div className="font-bold">{deleteMessage.message}</div>
          <div className="text-sm">{deleteMessage.employeeName}</div>
        </div>
      )}

      {successMessage.show && (
        <div className="fixed bottom-4 right-4 bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded-lg shadow-lg z-50 max-w-sm">
          <div className="font-bold">{successMessage.message}</div>
          <div className="text-sm">{successMessage.employeeName}</div>
        </div>
      )}

      {/* Header */}
      <div className="mb-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-2">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">Employee Management</h1>
            <p className="text-sm text-gray-600 mt-1">Manage employee details, preferences, and bulk operations</p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button 
              onClick={toggleArchived}
              className="px-4 py-2 text-sm border border-gray-300 rounded-lg hover:bg-[#F7941D] hover:text-white flex items-center gap-2 bg-white"
            >
              <Archive className="w-4 h-4" />
              <span className="hidden sm:inline">{showArchived ? 'Hide Archived' : 'Show Archived'}</span>
            </button>
            
            {/* Export and Import buttons */}
            <div className="relative group">
              <button className="px-4 py-2 text-sm border border-gray-300 rounded-lg hover:bg-[#F7941D] hover:text-white flex items-center gap-2 bg-white">
                <Download className="w-4 h-4" />
                <span className="hidden sm:inline">Export</span>
              </button>
              <div className="absolute right-0 mt-1 w-48 bg-white rounded-lg shadow-lg border border-gray-200 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-10">
                <button 
                  onClick={() => exportToCSV('csv')}
                  className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-t-lg"
                >
                  Export as CSV
                </button>
                <button 
                  onClick={() => exportToCSV('xlsx')}
                  className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                >
                  Export as XLSX
                </button>
                <button 
                  onClick={() => exportToCSV('txt')}
                  className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-b-lg"
                >
                  Export as TXT
                </button>
              </div>
            </div>

            <button 
              onClick={() => fileInputRef.current?.click()}
              className="px-4 py-2 text-sm border border-gray-300 rounded-lg hover:bg-[#F7941D] hover:text-white flex items-center gap-2 bg-white"
            >
              <Upload className="w-4 h-4" />
              <span className="hidden sm:inline">Import CSV</span>
            </button>
            <button 
              onClick={() => setAddEmployeeDialogOpen(true)}
              className="px-4 py-2 text-sm bg-cyan-600 text-white rounded-lg hover:bg-cyan-700 flex items-center gap-2"
            >
              <UserPlus className="w-4 h-4" />
              <span>Add Employee</span>
            </button>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg shadow-sm p-4 sm:p-6 mb-6">
        <div className="flex items-center gap-2 mb-4">
          <Filter className="w-5 h-5 text-gray-600" />
          <h2 className="text-lg font-semibold text-gray-900">Filters & Search</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Search</label>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search by name or ID..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Department</label>
            <select
              value={selectedDept}
              onChange={(e) => setSelectedDept(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
            >
              <option>All Departments</option>
              <option>Engineering</option>
              <option>Marketing</option>
              <option>HR</option>
              <option>Finance</option>
              <option>Sales</option>
              <option>Operations</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Shift</label>
            <select
              value={selectedShift}
              onChange={(e) => setSelectedShift(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
            >
              <option>All Shifts</option>
              <option>Morning</option>
              <option>Afternoon</option>
              <option>Night</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Food Type</label>
            <select
              value={selectedFoodType}
              onChange={(e) => setSelectedFoodType(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
            >
              <option>All Types</option>
              <option>Veg</option>
              <option>Non-Veg</option>
            </select>
          </div>
        </div>
      </div>

      {/* Bulk Action Bar */}
      {bulkAction.show && (
        <div className="bg-gray-100 border border-gray-200 rounded-lg p-4 mb-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="flex items-center gap-4">
              <span className="text-sm font-medium text-cyan-800">
                {bulkAction.count} Selected
              </span>
              <button
                onClick={clearSelection}
                className="px-4 py-2 text-sm bg-white text-gray-800 rounded-lg hover:bg-[#F7941D] hover:text-white"
              >
                Clear Selection
              </button>
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                onClick={handleMarkAsVeg}
                className="px-4 py-2 text-sm bg-white text-gray-800 rounded-lg hover:bg-[#F7941D] hover:text-white"
              >
                Mark as Veg
              </button>
              <button
                onClick={handleMarkAsNonVeg}
                className="px-4 py-2 text-sm bg-white text-gray-800 rounded-lg hover:bg-[#F7941D] hover:text-white"
              >
                Mark as Non-Veg
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Employee List */}
      <div className="bg-white rounded-lg shadow-sm overflow-hidden">
        <div className="p-3 sm:p-4 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-base font-semibold text-gray-900">Employee List</h2>
              <p className="text-xs text-gray-600 mt-0.5">
                Showing {indexOfFirstEmployee + 1}-{Math.min(indexOfLastEmployee, filteredEmployees.length)} of {filteredEmployees.length} employees
              </p>
            </div>
            <button
              onClick={toggleSelectAll}
              className="px-3 py-1.5 text-xs border border-gray-300 rounded-lg hover:bg-[#F7941D] hover:text-white flex items-center gap-2"
            >
              <CheckSquare className="w-3.5 h-3.5" />
              {selectedEmployees.length === currentEmployees.length ? 'Deselect All' : 'Select All'}
            </button>
          </div>
        </div>

        {/* Desktop Table */}
        <div className="hidden lg:block overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Select</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Employee ID</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Department</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Shift</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Food Type</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Meal Types</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Benefit</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">QR Code</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {currentEmployees.map((emp) => (
                <tr key={emp.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <input
                      type="checkbox"
                      checked={selectedEmployees.includes(emp.id)}
                      onChange={() => toggleSelectEmployee(emp.id)}
                      className="w-4 h-4 text-cyan-600 border-gray-300 rounded focus:ring-cyan-500"
                    />
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{emp.id}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-2">
                      <div>
                        <div 
                          className="text-sm font-medium text-gray-900 cursor-pointer hover:text-cyan-600 hover:underline"
                          onClick={() => handleViewEmployeeDetails(emp)}
                        >
                          {emp.name}
                        </div>
                        <div className="text-xs text-gray-500">{emp.email}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{emp.department}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="px-3 py-1 text-xs bg-white border border-gray-200 rounded-full text-gray-700">{emp.shift}</span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-3 py-1 text-xs rounded-full font-medium ${
                      emp.foodType === 'Veg' ? 'bg-cyan-600 text-white' : 'bg-gray-200 text-[#357C99]'
                    }`}>
                      {emp.foodType}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex flex-wrap gap-1">
                      {emp.mealTypes.map((meal) => (
                        <span key={meal} className="px-2 py-1 text-xs rounded bg-white border border-gray-200 rounded-full text-gray-800">
                          {meal}
                        </span>
                      ))}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-3 py-1 text-xs rounded-full font-medium ${
                      emp.benefit === 'free' ? 'bg-cyan-600 text-white' :
                      emp.benefit === 'subsidized' ? 'bg-gray-100 text-cyan-700' :
                      'bg-gray-200 text-gray-700'
                    }`}>
                      {emp.benefit}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <button 
                      onClick={() => handleQRCodeClick(emp)}
                      className="text-gray-800 hover:text-white hover:bg-[#F7941D] rounded-md p-3"
                    >
                      <QrCode className="w-5 h-5" />
                    </button>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-5">
                      <button 
                        onClick={() => handleEditClick(emp)}
                        className="text-gray-800 hover:text-white hover:bg-[#F7941D] rounded-md p-3"
                      >
                        <SquarePen className="w-4 h-4" />
                      </button>
                      <button 
                        onClick={() => handleArchiveEmployee(emp)}
                        className="text-gray-800 hover:text-white hover:bg-[#F7941D] rounded-md p-3"
                      >
                        <Archive className="w-4 h-4" />
                      </button>
                      <button 
                        onClick={() => handleDeleteClick(emp)}
                        className="text-gray-800 hover:text-white hover:bg-red-500 rounded-md p-3"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile/Tablet Cards */}
        <div className="lg:hidden divide-y divide-gray-200">
          {currentEmployees.map((emp) => (
            <div key={emp.id} className="p-4 hover:bg-gray-50">
              <div className="flex items-start gap-3">
                <input
                  type="checkbox"
                  checked={selectedEmployees.includes(emp.id)}
                  onChange={() => toggleSelectEmployee(emp.id)}
                  className="mt-1 w-4 h-4 text-cyan-600 border-gray-300 rounded focus:ring-cyan-500"
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <div 
                        className="text-sm font-semibold text-gray-900 cursor-pointer hover:text-cyan-600 hover:underline"
                        onClick={() => handleViewEmployeeDetails(emp)}
                      >
                        {emp.name}
                      </div>
                      <div className="text-xs text-gray-500">{emp.email}</div>
                      <div className="text-xs font-medium text-gray-600 mt-1">{emp.id}</div>
                    </div>
                    <div className="flex items-center gap-2">
                      <button 
                        onClick={() => handleQRCodeClick(emp)}
                        className="text-gray-400 hover:text-gray-600"
                      >
                        <QrCode className="w-5 h-5" />
                      </button>
                      <button 
                        onClick={() => handleEditClick(emp)}
                        className="text-gray-400 hover:text-cyan-600"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button 
                        onClick={() => handleArchiveEmployee(emp)}
                        className="text-gray-400 hover:text-orange-600"
                      >
                        <Archive className="w-4 h-4" />
                      </button>
                      <button 
                        onClick={() => handleDeleteClick(emp)}
                        className="text-gray-400 hover:text-red-600"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-sm">
                    <div>
                      <span className="text-gray-500">Department:</span>
                      <span className="ml-2 text-gray-900">{emp.department}</span>
                    </div>
                    <div>
                      <span className="text-gray-500">Shift:</span>
                      <span className="ml-2">
                        <span className="px-2 py-1 text-xs rounded-full bg-gray-100 text-gray-700">{emp.shift}</span>
                      </span>
                    </div>
                    <div>
                      <span className="text-gray-500">Food:</span>
                      <span className="ml-2">
                        <span className={`px-2 py-1 text-xs rounded-full font-medium ${
                          emp.foodType === 'Veg' ? 'bg-cyan-600 text-white' : 'bg-gray-200 text-gray-700'
                        }`}>
                          {emp.foodType}
                        </span>
                      </span>
                    </div>
                    <div>
                      <span className="text-gray-500">Benefit:</span>
                      <span className="ml-2">
                        <span className={`px-2 py-1 text-xs rounded-full font-medium ${
                          emp.benefit === 'free' ? 'bg-cyan-600 text-white' :
                          emp.benefit === 'subsidized' ? 'bg-cyan-100 text-cyan-700' :
                          'bg-gray-200 text-gray-700'
                        }`}>
                          {emp.benefit}
                        </span>
                      </span>
                    </div>
                  </div>
                  <div className="mt-2">
                    <span className="text-xs text-gray-500">Meals:</span>
                    <div className="flex flex-wrap gap-1 mt-1">
                      {emp.mealTypes.map((meal) => (
                        <span key={meal} className="px-2 py-1 text-xs rounded bg-gray-100 text-gray-700">
                          {meal}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Pagination */}
        {filteredEmployees.length > 0 && (
          <div className="px-6 py-4 border-t border-gray-200 bg-white">
            <div className="flex items-center justify-between">
              <div className="text-sm text-gray-700">
                Showing <span className="font-medium">{indexOfFirstEmployee + 1}</span> to{' '}
                <span className="font-medium">{Math.min(indexOfLastEmployee, filteredEmployees.length)}</span> of{' '}
                <span className="font-medium">{filteredEmployees.length}</span> results
              </div>
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => paginate(currentPage - 1)}
                  disabled={currentPage === 1}
                  className="px-3 py-1 text-sm border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-1"
                >
                  <ChevronLeft className="w-4 h-4" />
                  Previous
                </button>
                
                {/* Page Numbers */}
                <div className="flex items-center space-x-1">
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                    <button
                      key={page}
                      onClick={() => paginate(page)}
                      className={`px-3 py-1 text-sm border rounded-lg ${
                        currentPage === page
                          ? 'bg-cyan-600 text-white border-cyan-600'
                          : 'border-gray-300 text-gray-700 hover:bg-gray-50'
                      }`}
                    >
                      {page}
                    </button>
                  ))}
                </div>

                <button
                  onClick={() => paginate(currentPage + 1)}
                  disabled={currentPage === totalPages}
                  className="px-3 py-1 text-sm border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-1"
                >
                  Next
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Dialog Components */}
      <AddEmployeeDialog
        open={addEmployeeDialogOpen}
        onOpenChange={setAddEmployeeDialogOpen}
        newEmployee={newEmployee}
        onEmployeeChange={setNewEmployee}
        onMealTypeChange={handleMealTypeChange}
        onAddEmployee={handleAddEmployee}
        onResetForm={resetNewEmployeeForm}
      />

      <EditEmployeeDialog
        open={editEmployeeDialogOpen}
        onOpenChange={setEditEmployeeDialogOpen}
        editEmployee={editEmployee}
        onEmployeeChange={setEditEmployee}
        onMealTypeChange={handleEditMealTypeChange}
        onUpdateEmployee={handleUpdateEmployee}
      />

      <DeleteEmployeeDialog
        open={deleteDialogOpen}
        onOpenChange={setDeleteDialogOpen}
        selectedEmployee={selectedEmployee}
        onDeleteEmployee={handleDeleteEmployee}
      />

      <QRCodeDialog
        open={qrDialogOpen}
        onOpenChange={setQrDialogOpen}
        selectedEmployee={selectedEmployee}
      />

      <EmployeeDetailsDialog
        open={employeeDetailsDialogOpen}
        onOpenChange={setEmployeeDetailsDialogOpen}
        selectedEmployeeDetails={selectedEmployeeDetails}
      />
    </div>
  );
};

export default EmployeeManagement;