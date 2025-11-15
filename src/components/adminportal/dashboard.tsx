'use client';
import React, { useState } from 'react';
import { Coffee, Utensils, Cookie, UtensilsCrossed, Clock3Icon, Calendar } from 'lucide-react';

export default function Dashboard() {
  const [selectedRange, setSelectedRange] = useState<'daily' | 'weekly' | 'monthly'>('daily');
  
  // Mock data for different time ranges
  const data = {
    daily: {
      totalEmployees: 12,
      veg: 7,
      nonVeg: 5,
      revenue: '₹40',
      mealTypes: { breakfast: 6, lunch: 10, snacks: 8, dinner: 4 },
      shifts: { morning: 7, afternoon: 3, night: 2 },
      departments: [
        { name: 'Engineering', veg: 3, nonVeg: 0, total: 3 },
        { name: 'Marketing', veg: 1, nonVeg: 1, total: 2 },
        { name: 'HR', veg: 2, nonVeg: 0, total: 2 },
        { name: 'Finance', veg: 0, nonVeg: 2, total: 2 },
        { name: 'Sales', veg: 1, nonVeg: 1, total: 2 },
        { name: 'Operations', veg: 0, nonVeg: 1, total: 1 },
      ]
    },
    weekly: {
      totalEmployees: 84,
      veg: 49,
      nonVeg: 35,
      revenue: '₹280',
      mealTypes: { breakfast: 42, lunch: 70, snacks: 56, dinner: 28 },
      shifts: { morning: 49, afternoon: 21, night: 14 },
      departments: [
        { name: 'Engineering', veg: 21, nonVeg: 0, total: 21 },
        { name: 'Marketing', veg: 7, nonVeg: 7, total: 14 },
        { name: 'HR', veg: 14, nonVeg: 0, total: 14 },
        { name: 'Finance', veg: 0, nonVeg: 14, total: 14 },
        { name: 'Sales', veg: 7, nonVeg: 7, total: 14 },
        { name: 'Operations', veg: 0, nonVeg: 7, total: 7 },
      ]
    },
    monthly: {
      totalEmployees: 360,
      veg: 210,
      nonVeg: 150,
      revenue: '₹1,200',
      mealTypes: { breakfast: 180, lunch: 300, snacks: 240, dinner: 120 },
      shifts: { morning: 210, afternoon: 90, night: 60 },
      departments: [
        { name: 'Engineering', veg: 90, nonVeg: 0, total: 90 },
        { name: 'Marketing', veg: 30, nonVeg: 30, total: 60 },
        { name: 'HR', veg: 60, nonVeg: 0, total: 60 },
        { name: 'Finance', veg: 0, nonVeg: 60, total: 60 },
        { name: 'Sales', veg: 30, nonVeg: 30, total: 60 },
        { name: 'Operations', veg: 0, nonVeg: 30, total: 30 },
      ]
    }
  };

  const currentData = data[selectedRange];
  const vegPercentage = ((currentData.veg / currentData.totalEmployees) * 100).toFixed(1);
  const nonVegPercentage = ((currentData.nonVeg / currentData.totalEmployees) * 100).toFixed(1);

  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-6 lg:p-8">
      {/* Header */}
      <div className="mb-8">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">Dashboard</h1>
            <p className="text-sm text-gray-500 mt-1">Overview of canteen operations and analytics</p>
          </div>
          
          {/* Date Range Filter */}
          <div className="mt-4 sm:mt-0">
            <div className="flex items-center space-x-2 bg-white rounded-lg shadow-sm p-2 border">
              <Calendar className="w-4 h-4 text-gray-500" />
              <select 
                value={selectedRange}
                onChange={(e) => setSelectedRange(e.target.value as 'daily' | 'weekly' | 'monthly')}
                className="bg-transparent border-none text-sm font-medium text-gray-700 focus:outline-none focus:ring-0"
              >
                <option value="daily">Daily</option>
                <option value="weekly">Weekly</option>
                <option value="monthly">Monthly</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6 mb-8">
        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="text-sm text-gray-500 mb-2">Total Employees</div>
          <div className="text-3xl font-bold text-gray-900">{currentData.totalEmployees}</div>
          <div className="text-xs text-gray-400 mt-1">
            {selectedRange === 'daily' ? 'Today' : selectedRange === 'weekly' ? 'This week' : 'This month'}
          </div>
        </div>
        
        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center text-sm text-gray-500 mb-2">
            <svg className="w-4 h-4 mr-2" viewBox="0 0 24 24" fill="none">
              <Clock3Icon cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2"/>
              <path d="M12 2 L12 12 L22 12 A10 10 0 0 1 12 22 Z" fill="currentColor" opacity="0.3"/>
            </svg>
            Veg Preferred
          </div>
          <div className="text-3xl font-bold text-green-600">{currentData.veg}</div>
          <div className="text-xs text-gray-400 mt-1">{vegPercentage}% of total</div>
        </div>
        
        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center text-sm text-gray-500 mb-2">
            <svg className="w-4 h-4 mr-2" viewBox="0 0 24 24" fill="none">
              <Clock3Icon cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2"/>
              <path d="M12 2 L12 12 L22 12 A10 10 0 0 1 12 22 Z" fill="currentColor" opacity="0.3"/>
            </svg>
            Non-Veg Preferred
          </div>
          <div className="text-3xl font-bold text-orange-500">{currentData.nonVeg}</div>
          <div className="text-xs text-gray-400 mt-1">{nonVegPercentage}% of total</div>
        </div>
        
        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="text-sm text-gray-500 mb-2">
            {selectedRange === 'daily' ? "Today's Revenue" : 
             selectedRange === 'weekly' ? "Week's Revenue" : "Month's Revenue"}
          </div>
          <div className="text-3xl font-bold text-gray-900">{currentData.revenue}</div>
          <div className="text-xs text-gray-400 mt-1">
            {selectedRange === 'daily' ? 'Total today' : 
             selectedRange === 'weekly' ? 'Total this week' : 'Total this month'}
          </div>
        </div>
      </div>

      {/* Shift-wise Distribution */}
      <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center">
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
            </svg>
            <h2 className="text-lg font-semibold text-gray-900">Shift-wise Distribution</h2>
          </div>
          <span className="text-sm text-gray-500 capitalize">{selectedRange} view</span>
        </div>
        
        <div className="flex gap-4">
          {/* Morning Shift */}
          <div className="flex-1">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-700">Morning Shift</span>
              <span className="text-lg font-semibold text-gray-900">{currentData.shifts.morning}</span>
            </div>
            <div className="bg-gray-200 rounded-full h-4">
              <div 
                className="bg-blue-500 h-4 rounded-full" 
                style={{ width: `${(currentData.shifts.morning / currentData.totalEmployees) * 100}%` }}
              ></div>
            </div>
          </div>
          
          {/* Afternoon Shift */}
          <div className="flex-1">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-700">Afternoon Shift</span>
              <span className="text-lg font-semibold text-gray-900">{currentData.shifts.afternoon}</span>
            </div>
            <div className="bg-gray-200 rounded-full h-4">
              <div 
                className="bg-orange-500 h-4 rounded-full" 
                style={{ width: `${(currentData.shifts.afternoon / currentData.totalEmployees) * 100}%` }}
              ></div>
            </div>
          </div>
          
          {/* Night Shift */}
          <div className="flex-1">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-700">Night Shift</span>
              <span className="text-lg font-semibold text-gray-900">{currentData.shifts.night}</span>
            </div>
            <div className="bg-gray-200 rounded-full h-4">
              <div 
                className="bg-indigo-600 h-4 rounded-full" 
                style={{ width: `${(currentData.shifts.night / currentData.totalEmployees) * 100}%` }}
              ></div>
            </div>
          </div>
        </div>
      </div>

      {/* Meal Type Distribution */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6 mb-8">
        <div className="bg-orange-200 rounded-lg p-6">
          <div className="flex items-center text-sm text-gray-600 mb-2">
            <Coffee className="w-4 h-4 mr-2" />
            Breakfast
          </div>
          <div className="text-3xl font-bold text-gray-900 mb-1">{currentData.mealTypes.breakfast}</div>
          <div className="text-xs text-gray-500">employees</div>
        </div>
        
        <div className="bg-orange-200 rounded-lg p-6">
          <div className="flex items-center text-sm text-gray-600 mb-2">
            <Utensils className="w-4 h-4 mr-2" />
            Lunch
          </div>
          <div className="text-3xl font-bold text-gray-900 mb-1">{currentData.mealTypes.lunch}</div>
          <div className="text-xs text-gray-500">employees</div>
        </div>
        
        <div className="bg-orange-200 rounded-lg p-6">
          <div className="flex items-center text-sm text-gray-600 mb-2">
            <Cookie className="w-4 h-4 mr-2" />
            Snacks
          </div>
          <div className="text-3xl font-bold text-gray-900 mb-1">{currentData.mealTypes.snacks}</div>
          <div className="text-xs text-gray-500">employees</div>
        </div>
        
        <div className="bg-orange-200 rounded-lg p-6">
          <div className="flex items-center text-sm text-gray-600 mb-2">
            <UtensilsCrossed className="w-4 h-4 mr-2" />
            Dinner
          </div>
          <div className="text-3xl font-bold text-gray-900 mb-1">{currentData.mealTypes.dinner}</div>
          <div className="text-xs text-gray-500">employees</div>
        </div>
      </div>

      {/* Department-wise Food Preference */}
      <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-semibold text-gray-900">Department-wise Food Preference</h2>
          <span className="text-sm text-gray-500 capitalize">{selectedRange} view</span>
        </div>
        <div className="space-y-6">
          {currentData.departments.map((dept, index) => {
            const vegPercent = (dept.veg / dept.total) * 100;
            const nonVegPercent = (dept.nonVeg / dept.total) * 100;
            
            return (
              <div key={index}>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium text-gray-900">{dept.name}</span>
                  <span className="text-sm text-gray-500">{dept.total} employees</span>
                </div>
                <div className="flex gap-2 items-center">
                  {/* Veg Bar */}
                  <div className="flex-1 flex items-center">
                    <span className="text-xs text-gray-600 mr-2 min-w-[35px]">Veg: {dept.veg}</span>
                    <div className="flex-1 bg-gray-100 h-2 rounded-sm">
                      <div 
                        className="bg-green-500 h-2 rounded-sm"
                        style={{ width: `${vegPercent}%` }}
                      />
                    </div>
                  </div>
                  
                  {/* Non-Veg Bar */}
                  <div className="flex-1 flex items-center">
                    <div className="flex-1 bg-gray-100 h-2 rounded-sm">
                      <div 
                        className="bg-orange-500 h-2 rounded-sm"
                        style={{ width: `${nonVegPercent}%` }}
                      />
                    </div>
                    <span className="text-xs text-gray-600 ml-2 min-w-[55px]">Non-Veg: {dept.nonVeg}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom Stats */}
      {/* <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 lg:gap-6">
        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="text-sm text-gray-500 mb-2">Today's Bookings</div>
          <div className="text-3xl font-bold text-gray-900">3</div>
        </div>
        
        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="text-sm text-gray-500 mb-2">Checked In</div>
          <div className="text-3xl font-bold text-green-600">2</div>
        </div>
        
        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="text-sm text-gray-500 mb-2">Pending Check-in</div>
          <div className="text-3xl font-bold text-orange-500">1</div>
        </div>
      </div> */}
    </div>
  );
}