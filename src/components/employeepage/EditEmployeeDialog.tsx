"use client";
import React from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';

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

interface EditEmployeeDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  editEmployee: EmployeeForm;
  onEmployeeChange: (employee: EmployeeForm) => void;
  onMealTypeChange: (mealType: string, isChecked: boolean) => void;
  onUpdateEmployee: () => void;
}

const EditEmployeeDialog: React.FC<EditEmployeeDialogProps> = ({
  open,
  onOpenChange,
  editEmployee,
  onEmployeeChange,
  onMealTypeChange,
  onUpdateEmployee
}) => {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-xl font-bold">Edit Employee</DialogTitle>
          <p className="text-sm text-gray-600">Update employee details and preferences</p>
        </DialogHeader>
        
        <div className="space-y-6 py-4">
          {/* Form fields same as AddEmployeeDialog */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Full Name *
              </label>
              <input
                type="text"
                value={editEmployee.name}
                onChange={(e) => onEmployeeChange({...editEmployee, name: e.target.value})}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
                placeholder="Enter full name"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Employee ID *
              </label>
              <input
                type="text"
                value={editEmployee.employeeId}
                onChange={(e) => onEmployeeChange({...editEmployee, employeeId: e.target.value})}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
                placeholder="Enter employee ID"
              />
            </div>
          </div>

          {/* Additional form fields... */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Email *
              </label>
              <input
                type="email"
                value={editEmployee.email}
                onChange={(e) => onEmployeeChange({...editEmployee, email: e.target.value})}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
                placeholder="Enter email address"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Phone
              </label>
              <input
                type="tel"
                value={editEmployee.phone}
                onChange={(e) => onEmployeeChange({...editEmployee, phone: e.target.value})}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
                placeholder="Enter phone number"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Department
              </label>
              <input
                type="text"
                value={editEmployee.department}
                onChange={(e) => onEmployeeChange({...editEmployee, department: e.target.value})}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
                placeholder="Enter department"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Shift
              </label>
              <select
                value={editEmployee.shift}
                onChange={(e) => onEmployeeChange({...editEmployee, shift: e.target.value})}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
              >
                <option value="morning">Morning</option>
                <option value="afternoon">Afternoon</option>
                <option value="night">Night</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Preferred Food Type
              </label>
              <select
                value={editEmployee.foodType}
                onChange={(e) => onEmployeeChange({...editEmployee, foodType: e.target.value})}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
              >
                <option value="Vegetarian">Vegetarian</option>
                <option value="Non-Vegetarian">Non-Vegetarian</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Benefit Type
              </label>
              <select
                value={editEmployee.benefit}
                onChange={(e) => onEmployeeChange({...editEmployee, benefit: e.target.value})}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
              >
                <option value="Subsidized">Subsidized</option>
                <option value="Free">Free</option>
                <option value="Paid">Paid</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">
              Allowed Meal Types
            </label>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {['breakfast', 'lunch', 'snacks', 'dinner'].map((mealType) => (
                <label key={mealType} className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    checked={editEmployee.mealTypes.includes(mealType)}
                    onChange={(e) => onMealTypeChange(mealType, e.target.checked)}
                    className="w-4 h-4 text-cyan-600 border-gray-300 rounded focus:ring-cyan-500"
                  />
                  <span className="text-sm text-gray-700 capitalize">{mealType}</span>
                </label>
              ))}
            </div>
          </div>
        </div>

        <div className="flex justify-end gap-3 pt-6 border-t border-gray-200">
          <button
            onClick={() => onOpenChange(false)}
            className="px-6 py-2 text-sm border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={onUpdateEmployee}
            className="px-6 py-2 text-sm bg-cyan-600 text-white rounded-lg hover:bg-cyan-700 transition-colors"
          >
            Update Employee
          </button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default EditEmployeeDialog;