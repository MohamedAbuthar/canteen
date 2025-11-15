'use client';
import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { QrCode, Search, Filter, Download, Utensils, Users, UserCheck, Calendar } from 'lucide-react';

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

interface MealOrder {
  mealType: string;
  status: 'Preparing' | 'Ready' | 'Served' | 'Cancelled';
  orderTime: string;
  items: string[];
  amount: number;
}

interface Order {
  id: string;
  name: string;
  employeeId: string;
  foodType: 'Veg' | 'Non-Veg';
  type: 'Employee' | 'Visitor';
  meals: MealOrder[];
  totalAmount: number;
  department?: string;
  phoneNumber?: string;
  specialInstructions?: string;
  orderDate: Date;
}

export default function OrdersManagement() {
  const [showAddVisitor, setShowAddVisitor] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [typeFilter, setTypeFilter] = useState('All');
  const [foodTypeFilter, setFoodTypeFilter] = useState('All');
  const [timeFilter, setTimeFilter] = useState('All');

  const [employees] = useState<Employee[]>([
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
    }
  ]);

  const [orders, setOrders] = useState<Order[]>([
    {
      id: 'ORD001',
      name: 'Rajesh Kumar',
      employeeId: 'EMP001',
      foodType: 'Veg',
      type: 'Employee',
      totalAmount: 120,
      orderDate: new Date(),
      meals: [
        { mealType: 'Breakfast', status: 'Served', orderTime: '08:30 AM', items: ['Idli', 'Vada', 'Sambhar', 'Chutney', 'Tea/Coffee'], amount: 40 },
        { mealType: 'Lunch', status: 'Ready', orderTime: '12:30 PM', items: ['Dal Tadka', 'Paneer Curry', 'Roti (3)', 'Rice', 'Salad'], amount: 40 },
        { mealType: 'Snacks', status: 'Preparing', orderTime: '04:30 PM', items: ['Samosa', 'Tea/Coffee'], amount: 40 }
      ],
      department: 'Engineering'
    },
    {
      id: 'ORD002',
      name: 'Priya Sharma',
      employeeId: 'EMP002',
      foodType: 'Non-Veg',
      type: 'Employee',
      totalAmount: 80,
      orderDate: new Date(),
      meals: [
        { mealType: 'Breakfast', status: 'Served', orderTime: '08:45 AM', items: ['Egg Dosa', 'Sambhar', 'Chutney', 'Tea/Coffee'], amount: 40 },
        { mealType: 'Lunch', status: 'Ready', orderTime: '12:45 PM', items: ['Chicken Curry', 'Dal', 'Roti (3)', 'Rice', 'Salad'], amount: 40 }
      ],
      department: 'Marketing'
    },
    {
      id: 'ORD003',
      name: 'Rahul Visitor',
      employeeId: 'VIS001',
      foodType: 'Veg',
      type: 'Visitor',
      totalAmount: 80,
      orderDate: new Date(Date.now() - 86400000 * 2),
      meals: [
        { mealType: 'Lunch', status: 'Served', orderTime: '01:15 PM', items: ['Special Thali', 'Veg Biryani', 'Raita', 'Papad'], amount: 80 }
      ],
      phoneNumber: '+91 9876543299'
    },
    {
      id: 'ORD004',
      name: 'Amit Patel',
      employeeId: 'EMP003',
      foodType: 'Veg',
      type: 'Employee',
      totalAmount: 120,
      orderDate: new Date(Date.now() - 86400000 * 8),
      meals: [
        { mealType: 'Lunch', status: 'Preparing', orderTime: '01:30 PM', items: ['Rajma', 'Aloo Gobi', 'Roti (3)', 'Rice', 'Raita'], amount: 40 },
        { mealType: 'Snacks', status: 'Preparing', orderTime: '04:45 PM', items: ['Samosa', 'Tea/Coffee'], amount: 40 },
        { mealType: 'Dinner', status: 'Preparing', orderTime: '07:30 PM', items: ['Mixed Veg', 'Dal', 'Roti (3)', 'Rice'], amount: 40 }
      ],
      department: 'HR'
    },
    {
      id: 'ORD005',
      name: 'Sneha Reddy',
      employeeId: 'EMP004',
      foodType: 'Non-Veg',
      type: 'Employee',
      totalAmount: 120,
      orderDate: new Date(Date.now() - 86400000 * 35),
      meals: [
        { mealType: 'Breakfast', status: 'Served', orderTime: '08:15 AM', items: ['Egg Dosa', 'Sambhar', 'Chutney', 'Tea/Coffee'], amount: 40 },
        { mealType: 'Lunch', status: 'Ready', orderTime: '12:45 PM', items: ['Fish Curry', 'Dal', 'Roti (3)', 'Rice', 'Raita'], amount: 40 },
        { mealType: 'Snacks', status: 'Preparing', orderTime: '04:15 PM', items: ['Chicken Puff', 'Tea/Coffee'], amount: 40 }
      ],
      department: 'Finance'
    }
  ]);

  const [formData, setFormData] = useState({
    bookingType: 'free',
    employee: '',
    visitorName: '',
    phoneNumber: '',
    mealType: 'Lunch',
    foodType: 'Vegetarian',
    specialInstructions: ''
  });

  const filterOrdersByTime = (orders: Order[]) => {
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const weekAgo = new Date(today.getTime() - 7 * 86400000);
    const monthAgo = new Date(today.getTime() - 30 * 86400000);

    switch (timeFilter) {
      case 'Daily':
        return orders.filter(order => order.orderDate >= today);
      case 'Weekly':
        return orders.filter(order => order.orderDate >= weekAgo);
      case 'Monthly':
        return orders.filter(order => order.orderDate >= monthAgo);
      default:
        return orders;
    }
  };

  const filteredOrders = filterOrdersByTime(orders).filter(order => {
    const matchesSearch = searchTerm === '' || 
      order.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
      order.employeeId.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'All' || 
      order.meals.some(meal => meal.status === statusFilter);
    const matchesType = typeFilter === 'All' || order.type === typeFilter;
    const matchesFoodType = foodTypeFilter === 'All' || order.foodType === foodTypeFilter;
    return matchesSearch && matchesStatus && matchesType && matchesFoodType;
  });

  const handleStatusUpdate = (orderId: string, mealType: string, newStatus: MealOrder['status']) => {
    setOrders(orders.map(order => 
      order.id === orderId 
        ? {
            ...order,
            meals: order.meals.map(meal =>
              meal.mealType === mealType ? { ...meal, status: newStatus } : meal
            )
          }
        : order
    ));
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);
  };

  const handleAddVisitor = () => {
    const mealAmount = formData.bookingType === 'paid' 
      ? (formData.foodType === 'Vegetarian' ? 80 : 120)
      : 0;

    const newOrder: Order = {
      id: `ORD${String(orders.length + 1).padStart(3, '0')}`,
      name: formData.visitorName,
      employeeId: formData.bookingType === 'free' ? formData.employee : `VIS${String(orders.filter(o => o.type === 'Visitor').length + 1).padStart(3, '0')}`,
      foodType: formData.foodType === 'Vegetarian' ? 'Veg' : 'Non-Veg',
      type: 'Visitor',
      totalAmount: mealAmount,
      orderDate: new Date(),
      meals: [
        {
          mealType: formData.mealType,
          status: 'Preparing',
          orderTime: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true }),
          items: getMenuItems(formData.mealType, formData.foodType),
          amount: mealAmount
        }
      ],
      phoneNumber: formData.phoneNumber,
      specialInstructions: formData.specialInstructions
    };

    setOrders([newOrder, ...orders]);
    setShowAddVisitor(false);
    setFormData({
      bookingType: 'free',
      employee: '',
      visitorName: '',
      phoneNumber: '',
      mealType: 'Lunch',
      foodType: 'Vegetarian',
      specialInstructions: ''
    });
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);
  };

  const getMenuItems = (mealType: string, foodType: string): string[] => {
    const menu: any = {
      Breakfast: {
        Vegetarian: ['Idli', 'Vada', 'Sambhar', 'Chutney', 'Tea/Coffee'],
        'Non-Vegetarian': ['Egg Dosa', 'Sambhar', 'Chutney', 'Tea/Coffee']
      },
      Lunch: {
        Vegetarian: ['Dal Tadka', 'Paneer Curry', 'Roti (3)', 'Rice', 'Salad'],
        'Non-Vegetarian': ['Chicken Curry', 'Dal', 'Roti (3)', 'Rice', 'Salad']
      },
      Snacks: {
        Vegetarian: ['Samosa', 'Tea/Coffee'],
        'Non-Vegetarian': ['Chicken Puff', 'Tea/Coffee']
      },
      Dinner: {
        Vegetarian: ['Mixed Veg', 'Dal', 'Roti (3)', 'Rice'],
        'Non-Vegetarian': ['Mutton Curry', 'Dal', 'Roti (3)', 'Rice']
      }
    };
    return menu[mealType]?.[foodType] || ['Standard Meal'];
  };

  const getOverallStatus = (meals: MealOrder[]): string => {
    if (meals.every(meal => meal.status === 'Served')) return 'All Served';
    if (meals.some(meal => meal.status === 'Ready')) return 'Partially Ready';
    if (meals.some(meal => meal.status === 'Preparing')) return 'In Progress';
    if (meals.some(meal => meal.status === 'Cancelled')) return 'Partially Cancelled';
    return 'In Progress';
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'All Served': return 'bg-green-100 text-green-800';
      case 'Partially Ready': return 'bg-blue-100 text-blue-800';
      case 'In Progress': return 'bg-yellow-100 text-yellow-800';
      case 'Partially Cancelled': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getMealStatusColor = (status: MealOrder['status']) => {
    switch (status) {
      case 'Preparing': return 'bg-yellow-100 text-yellow-800';
      case 'Ready': return 'bg-blue-100 text-blue-800';
      case 'Served': return 'bg-green-100 text-green-800';
      case 'Cancelled': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const stats = {
    totalOrders: filteredOrders.length,
    totalMeals: filteredOrders.reduce((acc, order) => acc + order.meals.length, 0),
    preparing: filteredOrders.reduce((acc, order) => 
      acc + order.meals.filter(meal => meal.status === 'Preparing').length, 0),
    ready: filteredOrders.reduce((acc, order) => 
      acc + order.meals.filter(meal => meal.status === 'Ready').length, 0),
    served: filteredOrders.reduce((acc, order) => 
      acc + order.meals.filter(meal => meal.status === 'Served').length, 0),
    employees: filteredOrders.filter(o => o.type === 'Employee').length,
    visitors: filteredOrders.filter(o => o.type === 'Visitor').length,
    vegOrders: filteredOrders.filter(o => o.foodType === 'Veg').length,
    nonVegOrders: filteredOrders.filter(o => o.foodType === 'Non-Veg').length
  };

  const exportToCSV = () => {
    const headers = ['Order ID', 'Name', 'Employee/Visitor ID', 'Type', 'Food Type', 'Total Amount', 'Overall Status', 'Meals Details'];
    const csvData = filteredOrders.map(order => [
      order.id,
      order.name,
      order.employeeId,
      order.type,
      order.foodType,
      `₹${order.totalAmount}`,
      getOverallStatus(order.meals),
      order.meals.map(meal => `${meal.mealType}: ${meal.status} (${meal.orderTime})`).join('; ')
    ]);

    const csvContent = [
      headers.join(','),
      ...csvData.map(row => row.map(cell => `"${cell}"`).join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `orders_${timeFilter}_${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-3 sm:p-4 md:p-6 lg:p-8">
      {showSuccess && (
        <div className="fixed top-4 right-3 sm:right-4 bg-white rounded-lg shadow-lg p-3 sm:p-4 border-l-4 border-green-500 z-50 animate-slide-in max-w-xs sm:max-w-sm">
          <div className="font-semibold text-gray-900 text-sm sm:text-base">Order Updated</div>
          <div className="text-xs sm:text-sm text-gray-600">Order status has been updated</div>
        </div>
      )}

      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 sm:mb-8 gap-3 sm:gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900">Orders Management</h1>
          <p className="text-xs sm:text-sm text-gray-500 mt-1">Manage and track all meal orders</p>
        </div>
        <div className="flex flex-col sm:flex-row gap-2 sm:gap-3 w-full sm:w-auto">
          <Button onClick={exportToCSV} variant="outline" className="flex items-center gap-2 w-full sm:w-auto">
            <Download className="w-4 h-4" />
            <span className="text-sm">Export CSV</span>
          </Button>
          <Button onClick={() => setShowAddVisitor(true)} className="bg-[#357C99] hover:bg-[#2b687f] text-white flex items-center gap-2 w-full sm:w-auto">
            <Users className="w-4 h-4" />
            <span className="text-sm">Add Visitor Order</span>
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-8 gap-3 sm:gap-4 md:gap-6 mb-6 sm:mb-8">
        <div className="bg-white rounded-lg shadow-sm p-3 sm:p-4 md:p-6">
          <div className="flex items-center justify-between mb-2">
            <div className="text-xs sm:text-sm text-gray-500">Total Orders</div>
            <Utensils className="w-4 h-4 text-gray-400" />
          </div>
          <div className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900">{stats.totalOrders}</div>
        </div>
        <div className="bg-white rounded-lg shadow-sm p-3 sm:p-4 md:p-6">
          <div className="flex items-center justify-between mb-2">
            <div className="text-xs sm:text-sm text-gray-500">Total Meals</div>
            <Utensils className="w-4 h-4 text-gray-400" />
          </div>
          <div className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900">{stats.totalMeals}</div>
        </div>
        <div className="bg-white rounded-lg shadow-sm p-3 sm:p-4 md:p-6">
          <div className="flex items-center justify-between mb-2">
            <div className="text-xs sm:text-sm text-gray-500">Preparing</div>
            <div className="w-4 h-4 bg-yellow-400 rounded-full"></div>
          </div>
          <div className="text-xl sm:text-2xl md:text-3xl font-bold text-yellow-600">{stats.preparing}</div>
        </div>
        <div className="bg-white rounded-lg shadow-sm p-3 sm:p-4 md:p-6">
          <div className="flex items-center justify-between mb-2">
            <div className="text-xs sm:text-sm text-gray-500">Ready</div>
            <div className="w-4 h-4 bg-blue-400 rounded-full"></div>
          </div>
          <div className="text-xl sm:text-2xl md:text-3xl font-bold text-blue-600">{stats.ready}</div>
        </div>
        <div className="bg-white rounded-lg shadow-sm p-3 sm:p-4 md:p-6">
          <div className="flex items-center justify-between mb-2">
            <div className="text-xs sm:text-sm text-gray-500">Served</div>
            <div className="w-4 h-4 bg-green-400 rounded-full"></div>
          </div>
          <div className="text-xl sm:text-2xl md:text-3xl font-bold text-green-600">{stats.served}</div>
        </div>
        <div className="bg-white rounded-lg shadow-sm p-3 sm:p-4 md:p-6">
          <div className="flex items-center justify-between mb-2">
            <div className="text-xs sm:text-sm text-gray-500">Employees</div>
            <UserCheck className="w-4 h-4 text-gray-400" />
          </div>
          <div className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900">{stats.employees}</div>
        </div>
        <div className="bg-white rounded-lg shadow-sm p-3 sm:p-4 md:p-6">
          <div className="flex items-center justify-between mb-2">
            <div className="text-xs sm:text-sm text-gray-500">Visitors</div>
            <Users className="w-4 h-4 text-gray-400" />
          </div>
          <div className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900">{stats.visitors}</div>
        </div>
        <div className="bg-white rounded-lg shadow-sm p-3 sm:p-4 md:p-6">
          <div className="flex items-center justify-between mb-2">
            <div className="text-xs sm:text-sm text-gray-500">Veg Orders</div>
            <div className="w-4 h-4 bg-green-400 rounded-full"></div>
          </div>
          <div className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900">{stats.vegOrders}</div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-sm p-4 sm:p-6 mb-6">
        <div className="flex items-center gap-2 mb-4">
          <Filter className="w-5 h-5 text-gray-600" />
          <h2 className="text-lg font-semibold text-gray-900">Filters & Search</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Time Period</label>
            <div className="relative">
              <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <select
                value={timeFilter}
                onChange={(e) => setTimeFilter(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#357C99] focus:border-transparent text-sm"
              >
                <option value="All">All Time</option>
                <option value="Daily">Today</option>
                <option value="Weekly">This Week</option>
                <option value="Monthly">This Month</option>
              </select>
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Search</label>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search by name or ID..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#357C99] focus:border-transparent text-sm"
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#357C99] focus:border-transparent text-sm"
            >
              <option value="All">All Status</option>
              <option value="Preparing">Preparing</option>
              <option value="Ready">Ready</option>
              <option value="Served">Served</option>
              <option value="Cancelled">Cancelled</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Type</label>
            <select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#357C99] focus:border-transparent text-sm"
            >
              <option value="All">All Types</option>
              <option value="Employee">Employee</option>
              <option value="Visitor">Visitor</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Food Type</label>
            <select
              value={foodTypeFilter}
              onChange={(e) => setFoodTypeFilter(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#357C99] focus:border-transparent text-sm"
            >
              <option value="All">All Types</option>
              <option value="Veg">Vegetarian</option>
              <option value="Non-Veg">Non-Vegetarian</option>
            </select>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-sm">
        <div className="p-4 sm:p-6 border-b border-gray-200">
          <h2 className="text-base sm:text-lg md:text-xl font-semibold text-gray-900">All Orders</h2>
          <p className="text-xs sm:text-sm text-gray-500 mt-1">Manage and track meal orders in real-time</p>
        </div>

        <div className="hidden lg:block overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="text-left px-6 py-4 text-sm font-medium text-gray-500">Order ID</th>
                <th className="text-left px-6 py-4 text-sm font-medium text-gray-500">Customer</th>
                <th className="text-left px-6 py-4 text-sm font-medium text-gray-500">Type</th>
                <th className="text-left px-6 py-4 text-sm font-medium text-gray-500">Food Type</th>
                <th className="text-left px-6 py-4 text-sm font-medium text-gray-500">Meals</th>
                <th className="text-left px-6 py-4 text-sm font-medium text-gray-500">Total Amount</th>
                <th className="text-left px-6 py-4 text-sm font-medium text-gray-500">Overall Status</th>
                <th className="text-left px-6 py-4 text-sm font-medium text-gray-500">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filteredOrders.map((order) => (
                <tr key={order.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 text-sm font-medium text-gray-900">{order.id}</td>
                  <td className="px-6 py-4">
                    <div className="text-sm font-medium text-gray-900">{order.name}</div>
                    <div className="text-sm text-gray-500">{order.employeeId}</div>
                    {order.department && <div className="text-xs text-gray-400">{order.department}</div>}
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${
                      order.type === 'Employee' ? 'bg-blue-100 text-blue-800' : 'bg-purple-100 text-purple-800'
                    }`}>
                      {order.type}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${
                      order.foodType === 'Veg' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                    }`}>
                      {order.foodType}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="space-y-2">
                      {order.meals.map((meal, index) => (
                        <div key={index} className="flex items-center justify-between text-sm">
                          <div className="flex items-center gap-2">
                            <span className="font-medium text-gray-700 capitalize">{meal.mealType}</span>
                            <span className="text-gray-500 text-xs">{meal.orderTime}</span>
                          </div>
                          <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getMealStatusColor(meal.status)}`}>
                            {meal.status}
                          </span>
                        </div>
                      ))}
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm font-medium text-gray-900">₹{order.totalAmount}</td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(getOverallStatus(order.meals))}`}>
                      {getOverallStatus(order.meals)}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex flex-col gap-2">
                      {order.meals.map((meal, index) => (
                        <div key={index} className="flex flex-col gap-1">
                          {meal.status === 'Preparing' && (
                            <Button
                              onClick={() => handleStatusUpdate(order.id, meal.mealType, 'Ready')}
                              className="bg-blue-600 hover:bg-blue-700 text-white text-xs"
                              size="sm"
                            >
                              Mark {meal.mealType} Ready
                            </Button>
                          )}
                          {meal.status === 'Ready' && (
                            <Button
                              onClick={() => handleStatusUpdate(order.id, meal.mealType, 'Served')}
                              className="bg-green-600 hover:bg-green-700 text-white text-xs"
                              size="sm"
                            >
                              Mark {meal.mealType} Served
                            </Button>
                          )}
                          {meal.status !== 'Cancelled' && meal.status !== 'Served' && (
                            <Button
                              onClick={() => handleStatusUpdate(order.id, meal.mealType, 'Cancelled')}
                              variant="outline"
                              className="text-red-600 border-red-600 hover:bg-red-50 text-xs"
                              size="sm"
                            >
                              Cancel {meal.mealType}
                            </Button>
                          )}
                        </div>
                      ))}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="lg:hidden divide-y divide-gray-200">
          {filteredOrders.map((order) => (
            <div key={order.id} className="p-4 sm:p-6">
              <div className="flex justify-between items-start mb-3">
                <div className="flex-1">
                  <div className="font-semibold text-gray-900 text-sm sm:text-base">{order.name}</div>
                  <div className="text-xs text-gray-500 mt-1">{order.employeeId}</div>
                  {order.department && <div className="text-xs text-gray-400">{order.department}</div>}
                </div>
                <div className="flex flex-col items-end gap-1">
                  <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(getOverallStatus(order.meals))}`}>
                    {getOverallStatus(order.meals)}
                  </span>
                  <span className="text-sm font-medium text-gray-900">₹{order.totalAmount}</span>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3 mb-3 text-xs sm:text-sm">
                <div>
                  <span className="text-gray-500">Type: </span>
                  <span className={`font-medium ${order.type === 'Employee' ? 'text-blue-600' : 'text-purple-600'}`}>
                    {order.type}
                  </span>
                </div>
                <div>
                  <span className="text-gray-500">Food: </span>
                  <span className={`font-medium ${order.foodType === 'Veg' ? 'text-green-600' : 'text-red-600'}`}>
                    {order.foodType}
                  </span>
                </div>
              </div>
              <div className="mb-3">
                <div className="text-xs text-gray-500 mb-2">Meals:</div>
                <div className="space-y-2">
                  {order.meals.map((meal, index) => (
                    <div key={index} className="flex items-center justify-between text-sm bg-gray-50 px-3 py-2 rounded">
                      <div className="flex items-center gap-2">
                        <span className="font-medium text-gray-700 capitalize">{meal.mealType}</span>
                        <span className="text-gray-500 text-xs">{meal.orderTime}</span>
                      </div>
                      <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getMealStatusColor(meal.status)}`}>
                        {meal.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="flex flex-col gap-2">
                {order.meals.map((meal, index) => (
                  <div key={index} className="flex flex-col gap-1">
                    {meal.status === 'Preparing' && (
                      <Button
                        onClick={() => handleStatusUpdate(order.id, meal.mealType, 'Ready')}
                        className="bg-blue-600 hover:bg-blue-700 text-white text-sm"
                        size="sm"
                      >
                        Mark {meal.mealType} Ready
                      </Button>
                    )}
                    {meal.status === 'Ready' && (
                      <Button
                        onClick={() => handleStatusUpdate(order.id, meal.mealType, 'Served')}
                        className="bg-green-600 hover:bg-green-700 text-white text-sm"
                        size="sm"
                      >
                        Mark {meal.mealType} Served
                      </Button>
                    )}
                    {meal.status !== 'Cancelled' && meal.status !== 'Served' && (
                      <Button
                        onClick={() => handleStatusUpdate(order.id, meal.mealType, 'Cancelled')}
                        variant="outline"
                        className="text-red-600 border-red-600 hover:bg-red-50 text-sm"
                        size="sm"
                      >
                        Cancel {meal.mealType}
                      </Button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <Dialog open={showAddVisitor} onOpenChange={setShowAddVisitor}>
        <DialogContent className="max-w-[95vw] sm:max-w-md mx-2 sm:mx-auto">
          <DialogHeader>
            <DialogTitle className="text-lg sm:text-xl">Add Visitor Order</DialogTitle>
            <DialogDescription className="text-sm sm:text-base">
              Create a new meal order for visitor
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-3 sm:space-y-4 max-h-[70vh] sm:max-h-none overflow-y-auto">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Booking Type</label>
              <div className="space-y-2">
                <label className="flex items-center">
                  <input
                    type="radio"
                    name="bookingType"
                    value="free"
                    checked={formData.bookingType === 'free'}
                    onChange={(e) => setFormData({ ...formData, bookingType: e.target.value })}
                    className="w-4 h-4 text-[#357C99]"
                  />
                  <span className="ml-2 text-sm text-gray-900">Book under employee (Free)</span>
                </label>
                <label className="flex items-center">
                  <input
                    type="radio"
                    name="bookingType"
                    value="paid"
                    checked={formData.bookingType === 'paid'}
                    onChange={(e) => setFormData({ ...formData, bookingType: e.target.value })}
                    className="w-4 h-4 text-[#357C99]"
                  />
                  <span className="ml-2 text-sm text-gray-900">Direct booking (Paid)</span>
                </label>
              </div>
            </div>
            {formData.bookingType === 'free' && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Select Employee <span className="text-red-500">*</span>
                </label>
                <select
                  value={formData.employee}
                  onChange={(e) => setFormData({ ...formData, employee: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#357C99] focus:border-[#357C99] text-sm"
                >
                  <option value="">Choose employee</option>
                  {employees.map((emp) => (
                    <option key={emp.id} value={emp.id}>
                      {emp.name} ({emp.id})
                    </option>
                  ))}
                </select>
              </div>
            )}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Visitor Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={formData.visitorName}
                onChange={(e) => setFormData({ ...formData, visitorName: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#357C99] focus:border-[#357C99] text-sm"
                placeholder="Enter visitor name"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Phone Number <span className="text-red-500">*</span>
              </label>
              <input
                type="tel"
                value={formData.phoneNumber}
                onChange={(e) => setFormData({ ...formData, phoneNumber: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#357C99] focus:border-[#357C99] text-sm"
                placeholder="Enter phone number"
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Meal Type</label>
                <select
                  value={formData.mealType}
                  onChange={(e) => setFormData({ ...formData, mealType: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#357C99] focus:border-[#357C99] text-sm"
                >
                  <option value="Breakfast">Breakfast</option>
                  <option value="Lunch">Lunch</option>
                  <option value="Snacks">Snacks</option>
                  <option value="Dinner">Dinner</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Food Type</label>
                <select
                  value={formData.foodType}
                  onChange={(e) => setFormData({ ...formData, foodType: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#357C99] focus:border-[#357C99] text-sm"
                >
                  <option value="Vegetarian">Vegetarian</option>
                  <option value="Non-Vegetarian">Non-Vegetarian</option>
                </select>
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Special Instructions</label>
              <textarea
                value={formData.specialInstructions}
                onChange={(e) => setFormData({ ...formData, specialInstructions: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#357C99] focus:border-[#357C99] text-sm"
                placeholder="Any special requirements..."
                rows={2}
              />
            </div>
            {formData.bookingType === 'paid' && (
              <div className="bg-gray-50 px-3 py-3 rounded-lg">
                <div className="text-base font-medium text-gray-900">
                  Amount to Pay: ₹{formData.foodType === 'Vegetarian' ? '80' : '120'}
                </div>
              </div>
            )}
            <div className="flex flex-col sm:flex-row justify-end gap-2 sm:gap-3 pt-3 sm:pt-4">
              <Button
                variant="outline"
                onClick={() => setShowAddVisitor(false)}
                className="w-full sm:w-auto order-2 sm:order-1"
              >
                Cancel
              </Button>
              <Button
                onClick={handleAddVisitor}
                className="bg-[#357C99] hover:bg-[#2b687f] w-full sm:w-auto order-1 sm:order-2"
              >
                Create Order
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}