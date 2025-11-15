"use client";
import React, { useState, useEffect } from 'react';
import { Download, TrendingUp } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';

interface ReportItem {
  name: string;
}

interface ReportSection {
  title: string;
  description: string;
  reports: ReportItem[];
}

interface StatItem {
  label: string;
  value: string | number;
}

// Import the Order interface from orders page
interface Order {
  id: string;
  name: string;
  employeeId: string;
  foodType: 'Veg' | 'Non-Veg';
  type: 'Employee' | 'Visitor';
  amount: number;
  status: 'Preparing' | 'Ready' | 'Served' | 'Cancelled';
  orderTime: string;
  mealType: string;
  items: string[];
  department?: string;
  phoneNumber?: string;
  specialInstructions?: string;
}

// Import the Employee interface from employee page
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

const ReportsAnalytics = () => {
  const [toast, setToast] = useState<{ show: boolean; message: string }>({ 
    show: false, 
    message: '' 
  });

  // Dialog states
  const [employeeDialogOpen, setEmployeeDialogOpen] = useState(false);
  const [attendanceDialogOpen, setAttendanceDialogOpen] = useState(false);
  const [financialDialogOpen, setFinancialDialogOpen] = useState(false);
  const [customDialogOpen, setCustomDialogOpen] = useState(false);

  // Current report name states
  const [currentEmployeeReport, setCurrentEmployeeReport] = useState('');
  const [currentAttendanceReport, setCurrentAttendanceReport] = useState('');
  const [currentFinancialReport, setCurrentFinancialReport] = useState('');
  const [currentCustomReport, setCurrentCustomReport] = useState('');

  // Data states
  const [orders, setOrders] = useState<Order[]>([]);
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [loading, setLoading] = useState(true);

  // Form states for each dialog
  const [employeeFilters, setEmployeeFilters] = useState({
    departments: [] as string[],
    shifts: [] as string[]
  });

  const [attendanceFilters, setAttendanceFilters] = useState({
    fromDate: '',
    toDate: '',
    departments: [] as string[]
  });

  const [financialFilters, setFinancialFilters] = useState({
    fromDate: '',
    toDate: '',
    departments: [] as string[],
    shifts: [] as string[]
  });

  const [customFilters, setCustomFilters] = useState({
    fromDate: '',
    toDate: '',
    departments: [] as string[],
    shifts: [] as string[]
  });

  // Add hydration state
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    loadData();
  }, []);

  const loadData = () => {
    try {
      // Try to get orders from localStorage or use default
      const savedOrders = typeof window !== 'undefined' ? localStorage.getItem('canteen-orders') : null;
      const ordersData = savedOrders ? JSON.parse(savedOrders) : getDefaultOrders();
      setOrders(ordersData);

      // Try to get employees from localStorage or use default
      const savedEmployees = typeof window !== 'undefined' ? localStorage.getItem('canteen-employees') : null;
      const employeesData = savedEmployees ? JSON.parse(savedEmployees) : getDefaultEmployees();
      setEmployees(employeesData);
    } catch (error) {
      console.error('Error loading data:', error);
      // Use default data if no data available
      setOrders(getDefaultOrders());
      setEmployees(getDefaultEmployees());
    } finally {
      setLoading(false);
    }
  };

  // Default data in case no data is found in localStorage
  const getDefaultEmployees = (): Employee[] => [
    {
      id: 'EMP001',
      name: 'Rajesh Kumar',
      email: 'rajesh.kumar@company.com',
      phone: '+91 9876543210',
      department: 'Engineering',
      shift: 'Morning',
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
      shift: 'Morning',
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
      shift: 'Afternoon',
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
      shift: 'Morning',
      foodType: 'Non-Veg',
      mealTypes: ['breakfast', 'lunch', 'snacks'],
      benefit: 'free',
      archived: false
    }
  ];

  const getDefaultOrders = (): Order[] => [
    {
      id: 'ORD001',
      name: 'Rajesh Kumar',
      employeeId: 'EMP001',
      foodType: 'Veg',
      type: 'Employee',
      amount: 40,
      status: 'Served',
      orderTime: '2024-01-15 12:30 PM',
      mealType: 'Lunch',
      items: ['Dal Tadka', 'Paneer Curry', 'Roti (3)', 'Rice', 'Salad'],
      department: 'Engineering'
    },
    {
      id: 'ORD002',
      name: 'Priya Sharma',
      employeeId: 'EMP002',
      foodType: 'Non-Veg',
      type: 'Employee',
      amount: 0,
      status: 'Served',
      orderTime: '2024-01-15 12:45 PM',
      mealType: 'Lunch',
      items: ['Chicken Curry', 'Dal', 'Roti (3)', 'Rice', 'Salad'],
      department: 'Marketing'
    },
    {
      id: 'ORD003',
      name: 'Rahul Visitor',
      employeeId: 'VIS001',
      foodType: 'Veg',
      type: 'Visitor',
      amount: 80,
      status: 'Served',
      orderTime: '2024-01-15 01:15 PM',
      mealType: 'Lunch',
      items: ['Special Thali', 'Veg Biryani', 'Raita', 'Papad'],
      phoneNumber: '+91 9876543299'
    }
  ];

  const departments = ['Engineering', 'HR', 'Finance', 'Sales', 'Operations', 'Marketing'];
  const shifts = ['Morning', 'Afternoon', 'Night'];

  const reportSections: ReportSection[] = [
    {
      title: 'Employee Reports',
      description: 'Download employee-related data',
      reports: [
        { name: 'Employee Master List' },
        { name: 'Department-wise Distribution' },
        { name: 'Food Preference Report' }
      ]
    },
    {
      title: 'Attendance Reports',
      description: 'Download attendance and meal tracking data',
      reports: [
        { name: 'Daily Attendance Report' },
        { name: 'Weekly Summary Report' },
        { name: 'Monthly Statistics' }
      ]
    },
    {
      title: 'Financial Reports',
      description: 'Revenue and payment tracking',
      reports: [
        { name: 'Revenue Report' },
        { name: 'Subsidy Analysis' },
        { name: 'Payment Status Report' }
      ]
    },
    {
      title: 'Custom Reports',
      description: 'Generate custom analytics',
      reports: [
        { name: 'Shift-wise Analysis' },
        { name: 'Meal Type Distribution' },
        { name: 'Visitor Analytics' }
      ]
    }
  ];

  // Calculate stats from actual data
  const quickStats: StatItem[] = [
    { label: 'Total Employees', value: employees.length },
    { label: 'Total Orders', value: orders.length },
    { label: 'Veg Preference', value: `${Math.round((employees.filter(emp => emp.foodType === 'Veg').length / employees.length) * 100) || 0}%` },
    { label: 'Departments', value: new Set(employees.map(emp => emp.department)).size }
  ];

  const handleReportClick = (sectionTitle: string, reportName: string) => {
    switch (sectionTitle) {
      case 'Employee Reports':
        setCurrentEmployeeReport(reportName);
        setEmployeeDialogOpen(true);
        break;
      case 'Attendance Reports':
        setCurrentAttendanceReport(reportName);
        setAttendanceDialogOpen(true);
        break;
      case 'Financial Reports':
        setCurrentFinancialReport(reportName);
        setFinancialDialogOpen(true);
        break;
      case 'Custom Reports':
        setCurrentCustomReport(reportName);
        setCustomDialogOpen(true);
        break;
      default:
        break;
    }
  };

  const getEmployeeDialogDescription = (reportName: string) => {
    switch (reportName) {
      case 'Employee Master List':
        return 'Download complete employee database with all details';
      case 'Department-wise Distribution':
        return 'Get department-wise employee count and distribution';
      case 'Food Preference Report':
        return 'Download employee food preferences and dietary requirements';
      default:
        return 'Filter and download employee data';
    }
  };

  const getAttendanceDialogDescription = (reportName: string) => {
    switch (reportName) {
      case 'Daily Attendance Report':
        return 'Download daily meal attendance and check-in records';
      case 'Weekly Summary Report':
        return 'Get weekly attendance summary and trends';
      case 'Monthly Statistics':
        return 'Download monthly attendance analytics and patterns';
      default:
        return 'Filter attendance data by date and department';
    }
  };

  const getFinancialDialogDescription = (reportName: string) => {
    switch (reportName) {
      case 'Revenue Report':
        return 'Download revenue breakdown by date and category';
      case 'Subsidy Analysis':
        return 'Analyze subsidy utilization and cost distribution';
      case 'Payment Status Report':
        return 'Get payment status and outstanding amounts report';
      default:
        return 'Analyze revenue by date, department and shift';
    }
  };

  const getCustomDialogDescription = (reportName: string) => {
    switch (reportName) {
      case 'Shift-wise Analysis':
        return 'Analyze meal patterns and preferences by shift timings';
      case 'Meal Type Distribution':
        return 'Download meal type preferences and consumption patterns';
      case 'Visitor Analytics':
        return 'Get visitor meal booking and spending analytics';
      default:
        return 'Generate custom analytics by date, department and shift';
    }
  };

  // Filter data based on selected filters
  const filterEmployees = (filters: any) => {
    let filtered = [...employees];
    
    if (filters.departments && filters.departments.length > 0) {
      filtered = filtered.filter(emp => filters.departments.includes(emp.department));
    }
    
    if (filters.shifts && filters.shifts.length > 0) {
      filtered = filtered.filter(emp => filters.shifts.includes(emp.shift));
    }
    
    return filtered;
  };

  const filterOrders = (filters: any) => {
    let filtered = [...orders];
    
    // Date filtering
    if (filters.fromDate && filters.toDate) {
      filtered = filtered.filter(order => {
        try {
          const orderDate = new Date(order.orderTime.split(' ')[0]); // Get date part only
          const fromDate = new Date(filters.fromDate);
          const toDate = new Date(filters.toDate);
          return orderDate >= fromDate && orderDate <= toDate;
        } catch {
          return true; // If date parsing fails, include the order
        }
      });
    }
    
    // Department filtering
    if (filters.departments && filters.departments.length > 0) {
      filtered = filtered.filter(order => 
        order.department && filters.departments.includes(order.department)
      );
    }
    
    // Shift filtering (for employee orders)
    if (filters.shifts && filters.shifts.length > 0) {
      const employeeIdsInShift = employees
        .filter(emp => filters.shifts.includes(emp.shift))
        .map(emp => emp.id);
      
      filtered = filtered.filter(order => 
        employeeIdsInShift.includes(order.employeeId) || order.type === 'Visitor'
      );
    }
    
    return filtered;
  };

  const generateEmployeeCSV = (filters: any, reportName: string) => {
    const filteredEmployees = filterEmployees(filters);
    
    let headers: string[] = [];
    let data: any[] = [];

    switch (reportName) {
      case 'Employee Master List':
        headers = ['Employee ID', 'Name', 'Email', 'Phone', 'Department', 'Shift', 'Food Type', 'Benefit', 'Meal Types'];
        data = filteredEmployees.map(emp => [
          emp.id,
          emp.name,
          emp.email,
          emp.phone,
          emp.department,
          emp.shift,
          emp.foodType,
          emp.benefit,
          emp.mealTypes.join('; ')
        ]);
        break;
      
      case 'Department-wise Distribution':
        const deptCounts = filteredEmployees.reduce((acc, emp) => {
          acc[emp.department] = (acc[emp.department] || 0) + 1;
          return acc;
        }, {} as Record<string, number>);
        
        headers = ['Department', 'Employee Count', 'Percentage'];
        const totalEmployees = filteredEmployees.length;
        data = Object.entries(deptCounts).map(([dept, count]) => [
          dept,
          count,
          `${Math.round((count / totalEmployees) * 100)}%`
        ]);
        break;
      
      case 'Food Preference Report':
        const foodCounts = filteredEmployees.reduce((acc, emp) => {
          acc[emp.foodType] = (acc[emp.foodType] || 0) + 1;
          return acc;
        }, {} as Record<string, number>);
        
        headers = ['Food Type', 'Employee Count', 'Percentage'];
        const total = filteredEmployees.length;
        data = Object.entries(foodCounts).map(([foodType, count]) => [
          foodType,
          count,
          `${Math.round((count / total) * 100)}%`
        ]);
        break;
    }

    return { headers, data };
  };

  const generateAttendanceCSV = (filters: any, reportName: string) => {
    const filteredOrders = filterOrders(filters);
    
    let headers: string[] = [];
    let data: any[] = [];

    switch (reportName) {
      case 'Daily Attendance Report':
        headers = ['Date', 'Employee ID', 'Name', 'Department', 'Meal Type', 'Status', 'Order Time'];
        data = filteredOrders.map(order => [
          order.orderTime.split(' ')[0],
          order.employeeId,
          order.name,
          order.department || 'Visitor',
          order.mealType,
          order.status,
          order.orderTime
        ]);
        break;
      
      case 'Weekly Summary Report':
        const weeklyData = filteredOrders.reduce((acc, order) => {
          const date = new Date(order.orderTime);
          const weekNumber = Math.ceil(date.getDate() / 7);
          const week = `Week ${weekNumber} (${date.getMonth() + 1}/${date.getFullYear()})`;
          const key = week;
          
          if (!acc[key]) {
            acc[key] = { week, total: 0, served: 0 };
          }
          
          acc[key].total++;
          if (order.status === 'Served') {
            acc[key].served++;
          }
          
          return acc;
        }, {} as Record<string, any>);
        
        headers = ['Week', 'Total Orders', 'Served Orders', 'Attendance Rate'];
        data = Object.values(weeklyData).map((item: any) => [
          item.week,
          item.total,
          item.served,
          `${Math.round((item.served / item.total) * 100)}%`
        ]);
        break;
      
      case 'Monthly Statistics':
        const monthlyData = filteredOrders.reduce((acc, order) => {
          const date = new Date(order.orderTime);
          const month = date.toLocaleString('default', { month: 'long', year: 'numeric' });
          
          if (!acc[month]) {
            acc[month] = { month, total: 0, served: 0, revenue: 0 };
          }
          
          acc[month].total++;
          if (order.status === 'Served') {
            acc[month].served++;
            acc[month].revenue += order.amount;
          }
          
          return acc;
        }, {} as Record<string, any>);
        
        headers = ['Month', 'Total Orders', 'Served Orders', 'Revenue', 'Success Rate'];
        data = Object.values(monthlyData).map((item: any) => [
          item.month,
          item.total,
          item.served,
          `₹${item.revenue}`,
          `${Math.round((item.served / item.total) * 100)}%`
        ]);
        break;
    }

    return { headers, data };
  };

  const generateFinancialCSV = (filters: any, reportName: string) => {
    const filteredOrders = filterOrders(filters);
    
    let headers: string[] = [];
    let data: any[] = [];

    switch (reportName) {
      case 'Revenue Report':
        headers = ['Date', 'Order ID', 'Customer', 'Type', 'Department', 'Meal Type', 'Amount', 'Status'];
        data = filteredOrders.map(order => [
          order.orderTime,
          order.id,
          order.name,
          order.type,
          order.department || 'Visitor',
          order.mealType,
          `₹${order.amount}`,
          order.status
        ]);
        break;
      
      case 'Subsidy Analysis':
        const subsidyData = filteredOrders.reduce((acc, order) => {
          const type = order.amount === 0 ? 'Free' : order.amount < 80 ? 'Subsidized' : 'Full Price';
          if (!acc[type]) {
            acc[type] = { type, count: 0, totalAmount: 0 };
          }
          
          acc[type].count++;
          acc[type].totalAmount += order.amount;
          return acc;
        }, {} as Record<string, any>);
        
        headers = ['Meal Type', 'Count', 'Total Revenue', 'Average per Meal'];
        data = Object.values(subsidyData).map((item: any) => [
          item.type,
          item.count,
          `₹${item.totalAmount}`,
          `₹${Math.round(item.totalAmount / item.count)}`
        ]);
        break;
      
      case 'Payment Status Report':
        const paymentData = filteredOrders.reduce((acc, order) => {
          const status = order.amount === 0 ? 'Free' : 'Paid';
          const key = status;
          if (!acc[key]) {
            acc[key] = { status, count: 0, totalAmount: 0 };
          }
          
          acc[key].count++;
          acc[key].totalAmount += order.amount;
          return acc;
        }, {} as Record<string, any>);
        
        headers = ['Payment Status', 'Order Count', 'Total Amount', 'Percentage'];
        const totalOrders = filteredOrders.length;
        data = Object.values(paymentData).map((item: any) => [
          item.status,
          item.count,
          `₹${item.totalAmount}`,
          `${Math.round((item.count / totalOrders) * 100)}%`
        ]);
        break;
    }

    return { headers, data };
  };

  const generateCustomCSV = (filters: any, reportName: string) => {
    const filteredOrders = filterOrders(filters);
    
    let headers: string[] = [];
    let data: any[] = [];

    switch (reportName) {
      case 'Shift-wise Analysis':
        const shiftData = filteredOrders.reduce((acc, order) => {
          const employee = employees.find(emp => emp.id === order.employeeId);
          const shift = employee?.shift || (order.type === 'Visitor' ? 'Visitor' : 'Unknown');
          
          if (!acc[shift]) {
            acc[shift] = { shift, total: 0, revenue: 0, avgAmount: 0 };
          }
          
          acc[shift].total++;
          acc[shift].revenue += order.amount;
          acc[shift].avgAmount = acc[shift].revenue / acc[shift].total;
          
          return acc;
        }, {} as Record<string, any>);
        
        headers = ['Shift', 'Total Orders', 'Total Revenue', 'Average per Order'];
        data = Object.values(shiftData).map((item: any) => [
          item.shift,
          item.total,
          `₹${item.revenue}`,
          `₹${Math.round(item.avgAmount)}`
        ]);
        break;
      
      case 'Meal Type Distribution':
        const mealData = filteredOrders.reduce((acc, order) => {
          if (!acc[order.mealType]) {
            acc[order.mealType] = { mealType: order.mealType, count: 0, revenue: 0 };
          }
          
          acc[order.mealType].count++;
          acc[order.mealType].revenue += order.amount;
          return acc;
        }, {} as Record<string, any>);
        
        headers = ['Meal Type', 'Order Count', 'Total Revenue', 'Average per Order'];
        data = Object.values(mealData).map((item: any) => [
          item.mealType,
          item.count,
          `₹${item.revenue}`,
          `₹${Math.round(item.revenue / item.count)}`
        ]);
        break;
      
      case 'Visitor Analytics':
        const visitorOrders = filteredOrders.filter(order => order.type === 'Visitor');
        const visitorData = visitorOrders.reduce((acc, order) => {
          const date = order.orderTime.split(' ')[0];
          if (!acc[date]) {
            acc[date] = { date, count: 0, revenue: 0 };
          }
          
          acc[date].count++;
          acc[date].revenue += order.amount;
          return acc;
        }, {} as Record<string, any>);
        
        headers = ['Date', 'Visitor Count', 'Total Revenue', 'Average per Visitor'];
        data = Object.values(visitorData).map((item: any) => [
          item.date,
          item.count,
          `₹${item.revenue}`,
          `₹${Math.round(item.revenue / item.count)}`
        ]);
        break;
    }

    return { headers, data };
  };

  const downloadCSV = (headers: string[], data: any[], filename: string) => {
    const csvContent = [
      headers.join(','),
      ...data.map(row => row.map((cell: any) => `"${String(cell).replace(/"/g, '""')}"`).join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `${filename}_${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleDownload = (reportType: string, filters: any, reportName: string) => {
    try {
      let csvData: { headers: string[], data: any[] } = { headers: [], data: [] };

      switch (reportType) {
        case 'Employee Reports':
          csvData = generateEmployeeCSV(filters, reportName);
          break;
        case 'Attendance Reports':
          csvData = generateAttendanceCSV(filters, reportName);
          break;
        case 'Financial Reports':
          csvData = generateFinancialCSV(filters, reportName);
          break;
        case 'Custom Reports':
          csvData = generateCustomCSV(filters, reportName);
          break;
      }

      if (csvData.headers.length > 0 && csvData.data.length > 0) {
        downloadCSV(csvData.headers, csvData.data, reportName.replace(/\s+/g, '_'));
        setToast({ 
          show: true, 
          message: `${reportName} downloaded successfully with ${csvData.data.length} records` 
        });
      } else {
        setToast({ 
          show: true, 
          message: 'No data available for the selected filters' 
        });
      }

    } catch (error) {
      console.error('Error generating report:', error);
      setToast({ 
        show: true, 
        message: 'Error generating report. Please try again.' 
      });
    }

    setTimeout(() => {
      setToast({ show: false, message: '' });
    }, 3000);

    // Close the dialog
    switch (reportType) {
      case 'Employee Reports':
        setEmployeeDialogOpen(false);
        break;
      case 'Attendance Reports':
        setAttendanceDialogOpen(false);
        break;
      case 'Financial Reports':
        setFinancialDialogOpen(false);
        break;
      case 'Custom Reports':
        setCustomDialogOpen(false);
        break;
    }
  };

  const resetEmployeeFilters = () => {
    setEmployeeFilters({
      departments: [],
      shifts: []
    });
  };

  const resetAttendanceFilters = () => {
    setAttendanceFilters({
      fromDate: '',
      toDate: '',
      departments: []
    });
  };

  const resetFinancialFilters = () => {
    setFinancialFilters({
      fromDate: '',
      toDate: '',
      departments: [],
      shifts: []
    });
  };

  const resetCustomFilters = () => {
    setCustomFilters({
      fromDate: '',
      toDate: '',
      departments: [],
      shifts: []
    });
  };

  const toggleDepartment = (department: string, filters: any, setFilters: React.Dispatch<React.SetStateAction<any>>) => {
    const newDepartments = filters.departments.includes(department)
      ? filters.departments.filter((d: string) => d !== department)
      : [...filters.departments, department];
    setFilters({ ...filters, departments: newDepartments });
  };

  const toggleShift = (shift: string, filters: any, setFilters: React.Dispatch<React.SetStateAction<any>>) => {
    const newShifts = filters.shifts.includes(shift)
      ? filters.shifts.filter((s: string) => s !== shift)
      : [...filters.shifts, shift];
    setFilters({ ...filters, shifts: newShifts });
  };

  // Helper function to handle select all departments
  const handleSelectAllDepartments = (selectAll: boolean, filters: any, setFilters: React.Dispatch<React.SetStateAction<any>>) => {
    if (selectAll) {
      setFilters({ ...filters, departments: [...departments] });
    } else {
      setFilters({ ...filters, departments: [] });
    }
  };

  // Employee Reports Dialog
  const EmployeeReportsDialog = () => (
    <Dialog open={employeeDialogOpen} onOpenChange={setEmployeeDialogOpen}>
      <DialogContent className="sm:max-w-md max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-lg sm:text-xl">{currentEmployeeReport}</DialogTitle>
          <DialogDescription className="text-sm sm:text-base">
            {getEmployeeDialogDescription(currentEmployeeReport)}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-4">
          {/* Departments */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="block text-sm font-medium text-gray-700">
                Departments
              </label>
              <label className="flex items-center space-x-2 text-sm text-gray-600">
                <input
                  type="checkbox"
                  checked={employeeFilters.departments.length === departments.length}
                  onChange={(e) => handleSelectAllDepartments(e.target.checked, employeeFilters, setEmployeeFilters)}
                  className="w-4 h-4 text-[#357C99] border-gray-300 rounded focus:ring-[#357C99]"
                />
                <span>Select All</span>
              </label>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {departments.map((dept) => (
                <label key={dept} className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    checked={employeeFilters.departments.includes(dept)}
                    onChange={() => toggleDepartment(dept, employeeFilters, setEmployeeFilters)}
                    className="w-4 h-4 text-[#357C99] border-gray-300 rounded focus:ring-[#357C99]"
                  />
                  <span className="text-sm text-gray-700">{dept}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Shifts */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Shifts
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              {shifts.map((shift) => (
                <label key={shift} className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    checked={employeeFilters.shifts.includes(shift)}
                    onChange={() => toggleShift(shift, employeeFilters, setEmployeeFilters)}
                    className="w-4 h-4 text-[#357C99] border-gray-300 rounded focus:ring-[#357C99]"
                  />
                  <span className="text-sm text-gray-700">{shift}</span>
                </label>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-gray-200">
          <button
            onClick={resetEmployeeFilters}
            className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors text-sm"
          >
            Reset Filters
          </button>
          <button
            onClick={() => setEmployeeDialogOpen(false)}
            className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors text-sm"
          >
            Cancel
          </button>
          <button
            onClick={() => handleDownload('Employee Reports', employeeFilters, currentEmployeeReport)}
            className="flex-1 px-4 py-2 bg-[#357C99] hover:bg-[#2b687f] text-white rounded-lg transition-colors text-sm"
          >
            Download CSV
          </button>
        </div>
      </DialogContent>
    </Dialog>
  );

  // Attendance Reports Dialog
  const AttendanceReportsDialog = () => (
    <Dialog open={attendanceDialogOpen} onOpenChange={setAttendanceDialogOpen}>
      <DialogContent className="sm:max-w-md max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-lg sm:text-xl">{currentAttendanceReport}</DialogTitle>
          <DialogDescription className="text-sm sm:text-base">
            {getAttendanceDialogDescription(currentAttendanceReport)}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-4">
          {/* Date Range */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                From Date
              </label>
              <input
                type="date"
                value={attendanceFilters.fromDate}
                onChange={(e) => setAttendanceFilters({ ...attendanceFilters, fromDate: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#357C99] focus:border-[#357C99] text-sm"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                To Date
              </label>
              <input
                type="date"
                value={attendanceFilters.toDate}
                onChange={(e) => setAttendanceFilters({ ...attendanceFilters, toDate: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#357C99] focus:border-[#357C99] text-sm"
              />
            </div>
          </div>

          {/* Departments */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="block text-sm font-medium text-gray-700">
                Departments
              </label>
              <label className="flex items-center space-x-2 text-sm text-gray-600">
                <input
                  type="checkbox"
                  checked={attendanceFilters.departments.length === departments.length}
                  onChange={(e) => handleSelectAllDepartments(e.target.checked, attendanceFilters, setAttendanceFilters)}
                  className="w-4 h-4 text-[#357C99] border-gray-300 rounded focus:ring-[#357C99]"
                />
                <span>Select All</span>
              </label>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {departments.map((dept) => (
                <label key={dept} className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    checked={attendanceFilters.departments.includes(dept)}
                    onChange={() => toggleDepartment(dept, attendanceFilters, setAttendanceFilters)}
                    className="w-4 h-4 text-[#357C99] border-gray-300 rounded focus:ring-[#357C99]"
                  />
                  <span className="text-sm text-gray-700">{dept}</span>
                </label>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-gray-200">
          <button
            onClick={resetAttendanceFilters}
            className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors text-sm"
          >
            Reset Filters
          </button>
          <button
            onClick={() => setAttendanceDialogOpen(false)}
            className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors text-sm"
          >
            Cancel
          </button>
          <button
            onClick={() => handleDownload('Attendance Reports', attendanceFilters, currentAttendanceReport)}
            className="flex-1 px-4 py-2 bg-[#357C99] hover:bg-[#2b687f] text-white rounded-lg transition-colors text-sm"
          >
            Download CSV
          </button>
        </div>
      </DialogContent>
    </Dialog>
  );

  // Financial Reports Dialog
  const FinancialReportsDialog = () => (
    <Dialog open={financialDialogOpen} onOpenChange={setFinancialDialogOpen}>
      <DialogContent className="sm:max-w-md max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-lg sm:text-xl">{currentFinancialReport}</DialogTitle>
          <DialogDescription className="text-sm sm:text-base">
            {getFinancialDialogDescription(currentFinancialReport)}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-4">
          {/* Date Range */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                From Date
              </label>
              <input
                type="date"
                value={financialFilters.fromDate}
                onChange={(e) => setFinancialFilters({ ...financialFilters, fromDate: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#357C99] focus:border-[#357C99] text-sm"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                To Date
              </label>
              <input
                type="date"
                value={financialFilters.toDate}
                onChange={(e) => setFinancialFilters({ ...financialFilters, toDate: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#357C99] focus:border-[#357C99] text-sm"
              />
            </div>
          </div>

          {/* Departments */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="block text-sm font-medium text-gray-700">
                Departments
              </label>
              <label className="flex items-center space-x-2 text-sm text-gray-600">
                <input
                  type="checkbox"
                  checked={financialFilters.departments.length === departments.length}
                  onChange={(e) => handleSelectAllDepartments(e.target.checked, financialFilters, setFinancialFilters)}
                  className="w-4 h-4 text-[#357C99] border-gray-300 rounded focus:ring-[#357C99]"
                />
                <span>Select All</span>
              </label>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {departments.map((dept) => (
                <label key={dept} className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    checked={financialFilters.departments.includes(dept)}
                    onChange={() => toggleDepartment(dept, financialFilters, setFinancialFilters)}
                    className="w-4 h-4 text-[#357C99] border-gray-300 rounded focus:ring-[#357C99]"
                  />
                  <span className="text-sm text-gray-700">{dept}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Shifts */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Shifts
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              {shifts.map((shift) => (
                <label key={shift} className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    checked={financialFilters.shifts.includes(shift)}
                    onChange={() => toggleShift(shift, financialFilters, setFinancialFilters)}
                    className="w-4 h-4 text-[#357C99] border-gray-300 rounded focus:ring-[#357C99]"
                  />
                  <span className="text-sm text-gray-700">{shift}</span>
                </label>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-gray-200">
          <button
            onClick={resetFinancialFilters}
            className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors text-sm"
          >
            Reset Filters
          </button>
          <button
            onClick={() => setFinancialDialogOpen(false)}
            className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors text-sm"
          >
            Cancel
          </button>
          <button
            onClick={() => handleDownload('Financial Reports', financialFilters, currentFinancialReport)}
            className="flex-1 px-4 py-2 bg-[#357C99] hover:bg-[#2b687f] text-white rounded-lg transition-colors text-sm"
          >
            Download CSV
          </button>
        </div>
      </DialogContent>
    </Dialog>
  );

  // Custom Reports Dialog
  const CustomReportsDialog = () => (
    <Dialog open={customDialogOpen} onOpenChange={setCustomDialogOpen}>
      <DialogContent className="sm:max-w-md max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-lg sm:text-xl">{currentCustomReport}</DialogTitle>
          <DialogDescription className="text-sm sm:text-base">
            {getCustomDialogDescription(currentCustomReport)}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-4">
          {/* Date Range */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                From Date
              </label>
              <input
                type="date"
                value={customFilters.fromDate}
                onChange={(e) => setCustomFilters({ ...customFilters, fromDate: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#357C99] focus:border-[#357C99] text-sm"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                To Date
              </label>
              <input
                type="date"
                value={customFilters.toDate}
                onChange={(e) => setCustomFilters({ ...customFilters, toDate: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#357C99] focus:border-[#357C99] text-sm"
              />
            </div>
          </div>

          {/* Departments */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="block text-sm font-medium text-gray-700">
                Departments
              </label>
              <label className="flex items-center space-x-2 text-sm text-gray-600">
                <input
                  type="checkbox"
                  checked={customFilters.departments.length === departments.length}
                  onChange={(e) => handleSelectAllDepartments(e.target.checked, customFilters, setCustomFilters)}
                  className="w-4 h-4 text-[#357C99] border-gray-300 rounded focus:ring-[#357C99]"
                />
                <span>Select All</span>
              </label>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {departments.map((dept) => (
                <label key={dept} className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    checked={customFilters.departments.includes(dept)}
                    onChange={() => toggleDepartment(dept, customFilters, setCustomFilters)}
                    className="w-4 h-4 text-[#357C99] border-gray-300 rounded focus:ring-[#357C99]"
                  />
                  <span className="text-sm text-gray-700">{dept}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Shifts */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Shifts
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              {shifts.map((shift) => (
                <label key={shift} className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    checked={customFilters.shifts.includes(shift)}
                    onChange={() => toggleShift(shift, customFilters, setCustomFilters)}
                    className="w-4 h-4 text-[#357C99] border-gray-300 rounded focus:ring-[#357C99]"
                  />
                  <span className="text-sm text-gray-700">{shift}</span>
                </label>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-gray-200">
          <button
            onClick={resetCustomFilters}
            className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors text-sm"
          >
            Reset Filters
          </button>
          <button
            onClick={() => setCustomDialogOpen(false)}
            className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors text-sm"
          >
            Cancel
          </button>
          <button
            onClick={() => handleDownload('Custom Reports', customFilters, currentCustomReport)}
            className="flex-1 px-4 py-2 bg-[#357C99] hover:bg-[#2b687f] text-white rounded-lg transition-colors text-sm"
          >
            Download CSV
          </button>
        </div>
      </DialogContent>
    </Dialog>
  );

  // Don't render anything until mounted to avoid hydration mismatch
  if (!isMounted) {
    return (
      <div className="min-h-screen bg-gray-50 p-4 sm:p-6 lg:p-8">
        <div className="mb-8">
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">Reports & Analytics</h1>
          <p className="text-sm text-gray-600 mt-1">Generate and download various canteen reports</p>
        </div>
        <div className="animate-pulse">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <div className="h-6 bg-gray-200 rounded w-1/3 mb-2"></div>
                <div className="h-4 bg-gray-200 rounded w-1/2 mb-4"></div>
                <div className="space-y-2">
                  {[1, 2, 3].map((j) => (
                    <div key={j} className="h-12 bg-gray-100 rounded-lg"></div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-6 lg:p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">Reports & Analytics</h1>
        <p className="text-sm text-gray-600 mt-1">Generate and download various canteen reports</p>
      </div>

      {/* Report Sections Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {reportSections.map((section, index) => (
          <div key={index} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-1">{section.title}</h2>
            <p className="text-sm text-gray-600 mb-4">{section.description}</p>
            
            <div className="space-y-2">
              {section.reports.map((report, reportIndex) => (
                <button
                  key={reportIndex}
                  onClick={() => handleReportClick(section.title, report.name)}
                  className="w-full flex items-center gap-3 px-4 py-3 text-sm text-gray-700 bg-white border border-gray-200 rounded-lg hover:bg-[#F7941D] hover:text-white hover:border-gray-300 transition-all group"
                >
                  <Download className="w-4 h-4 text-gray-400 group-hover:text-white" />
                  <span className="flex-1 text-left font-medium">{report.name}</span>
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Quick Stats */}
      <div className="bg-blue-50 rounded-lg shadow-sm p-6">
        <div className="flex items-center gap-2 mb-6">
          <TrendingUp className="w-5 h-5 text-gray-700" />
          <h2 className="text-lg font-semibold text-gray-900">Quick Stats</h2>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {quickStats.map((stat, index) => (
            <div key={index}>
              <p className="text-xs text-gray-600 mb-2">{stat.label}</p>
              <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Dialog Components */}
      <EmployeeReportsDialog />
      <AttendanceReportsDialog />
      <FinancialReportsDialog />
      <CustomReportsDialog />

      {/* Toast Notification */}
      {toast.show && (
        <div className="fixed bottom-4 right-4 bg-white border border-gray-200 px-4 py-3 rounded-lg shadow-lg flex flex-col gap-1 animate-slide-up z-50 min-w-[280px]">
          <p className="font-semibold text-gray-900 text-sm">Report Generated</p>
          <p className="text-xs text-gray-600">{toast.message}</p>
        </div>
      )}

      <style jsx>{`
        @keyframes slide-up {
          from {
            transform: translateY(100%);
            opacity: 0;
          }
          to {
            transform: translateY(0);
            opacity: 1;
          }
        }
        .animate-slide-up {
          animation: slide-up 0.3s ease-out;
        }
      `}</style>
    </div>
  );
};

export default ReportsAnalytics;