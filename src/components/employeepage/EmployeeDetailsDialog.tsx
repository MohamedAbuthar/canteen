"use client";
import React from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';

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

interface EmployeeDetailsDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  selectedEmployeeDetails: Employee | null;
}

const EmployeeDetailsDialog: React.FC<EmployeeDetailsDialogProps> = ({
  open,
  onOpenChange,
  selectedEmployeeDetails
}) => {
  const getAttendanceHistory = (employeeId: string) => {
    return [
      { date: 'Nov 04, 2025', mealType: 'Lunch', foodType: 'Veg', time: '12:30 PM', amount: '₹40' },
      { date: 'Nov 03, 2025', mealType: 'Breakfast', foodType: 'Veg', time: '08:45 AM', amount: '₹40' },
      { date: 'Nov 03, 2025', mealType: 'Lunch', foodType: 'Veg', time: '01:15 PM', amount: '₹40' },
    ];
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-5xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold">Employee Details & Attendance</DialogTitle>
          <p className="text-sm text-gray-600">
            Viewing attendance history for {selectedEmployeeDetails?.name} ({selectedEmployeeDetails?.id})
          </p>
        </DialogHeader>

        {selectedEmployeeDetails && (
          <div className="space-y-6 py-4">
            {/* Employee Information Card */}
            <div className="bg-gray-50 rounded-lg p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Employee Information</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <label className="text-sm font-medium text-gray-600">Name</label>
                  <p className="text-base font-semibold text-gray-900 mt-1">{selectedEmployeeDetails.name}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-600">Employee ID</label>
                  <p className="text-base font-semibold text-gray-900 mt-1">{selectedEmployeeDetails.id}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-600">Email</label>
                  <p className="text-base font-semibold text-gray-900 mt-1">{selectedEmployeeDetails.email}</p>
                </div>
                
                <div>
                  <label className="text-sm font-medium text-gray-600">Department</label>
                  <p className="text-base font-semibold text-gray-900 mt-1">{selectedEmployeeDetails.department}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-600">Shift</label>
                  <p className="mt-1">
                    <span className="px-3 py-1 text-sm bg-white border border-gray-300 rounded-full text-gray-700 font-medium">
                      {selectedEmployeeDetails.shift}
                    </span>
                  </p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-600">Food Preference</label>
                  <p className="mt-1">
                    <span className="px-3 py-1 text-sm bg-cyan-600 text-white rounded-full font-medium">
                      {selectedEmployeeDetails.foodType === 'Veg' ? 'Vegetarian' : 'Non-Vegetarian'}
                    </span>
                  </p>
                </div>
              </div>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white border border-gray-200 rounded-lg p-6">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="text-sm font-medium text-gray-600">Total Meals</h4>
                  <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <p className="text-3xl font-bold text-gray-900">3</p>
              </div>

              <div className="bg-white border border-gray-200 rounded-lg p-6">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="text-sm font-medium text-gray-600">Total Spent</h4>
                  <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                  </svg>
                </div>
                <p className="text-3xl font-bold text-gray-900">₹120</p>
              </div>

              <div className="bg-white border border-gray-200 rounded-lg p-6">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="text-sm font-medium text-gray-600">Benefit Type</h4>
                  <span className="px-3 py-1 text-xs bg-cyan-600 text-white rounded-full font-medium">
                    {selectedEmployeeDetails.benefit}
                  </span>
                </div>
                <div className="mt-3">
                  <p className="text-sm text-gray-600 mb-2">Meal Types:</p>
                  <div className="flex flex-wrap gap-2">
                    {selectedEmployeeDetails.mealTypes.map((meal) => (
                      <span key={meal} className="px-3 py-1 text-sm bg-gray-100 text-gray-700 rounded border border-gray-300 font-medium">
                        {meal}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Recent Attendance History */}
            <div className="bg-white border border-gray-200 rounded-lg p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Recent Attendance History</h3>
              
              <div className="hidden md:block overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50 border-b border-gray-200">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Meal Type</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Food Type</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Check-in Time</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Amount</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {getAttendanceHistory(selectedEmployeeDetails.id).map((record, index) => (
                      <tr key={index} className="hover:bg-gray-50">
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center gap-2">
                            <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                            </svg>
                            <span className="text-sm text-gray-900">{record.date}</span>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className="px-3 py-1 text-sm bg-gray-100 text-gray-700 rounded-full font-medium">
                            {record.mealType}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className="px-3 py-1 text-sm bg-cyan-600 text-white rounded-full font-medium">
                            {record.foodType}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center gap-2">
                            <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            <span className="text-sm text-gray-900">{record.time}</span>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className="text-sm font-semibold text-gray-900">{record.amount}</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="md:hidden space-y-4">
                {getAttendanceHistory(selectedEmployeeDetails.id).map((record, index) => (
                  <div key={index} className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                        <span className="text-sm font-semibold text-gray-900">{record.date}</span>
                      </div>
                      <span className="text-sm font-bold text-gray-900">{record.amount}</span>
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <span className="text-xs text-gray-500">Meal Type:</span>
                        <div className="mt-1">
                          <span className="px-2 py-1 text-xs bg-gray-100 text-gray-700 rounded-full">
                            {record.mealType}
                          </span>
                        </div>
                      </div>
                      <div>
                        <span className="text-xs text-gray-500">Food Type:</span>
                        <div className="mt-1">
                          <span className="px-2 py-1 text-xs bg-cyan-600 text-white rounded-full">
                            {record.foodType}
                          </span>
                        </div>
                      </div>
                      <div className="col-span-2">
                        <span className="text-xs text-gray-500">Check-in Time:</span>
                        <div className="flex items-center gap-2 mt-1">
                          <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                          <span className="text-sm text-gray-900">{record.time}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
};

export default EmployeeDetailsDialog;