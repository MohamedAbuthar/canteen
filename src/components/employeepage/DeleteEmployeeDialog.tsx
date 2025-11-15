"use client";
import React from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Trash2 } from 'lucide-react';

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

interface DeleteEmployeeDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  selectedEmployee: Employee | null;
  onDeleteEmployee: () => void;
}

const DeleteEmployeeDialog: React.FC<DeleteEmployeeDialogProps> = ({
  open,
  onOpenChange,
  selectedEmployee,
  onDeleteEmployee
}) => {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-xl font-bold text-red-600">Delete Employee</DialogTitle>
          <p className="text-sm text-gray-600">
            Are you sure you want to delete this employee? This action cannot be undone.
          </p>
        </DialogHeader>
        
        {selectedEmployee && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 mt-4">
            <div className="flex items-center gap-3">
              <div className="flex-shrink-0">
                <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center">
                  <Trash2 className="w-5 h-5 text-red-600" />
                </div>
              </div>
              <div>
                <p className="font-semibold text-gray-900">{selectedEmployee.name}</p>
                <p className="text-sm text-gray-600">{selectedEmployee.id} • {selectedEmployee.department}</p>
              </div>
            </div>
          </div>
        )}

        <div className="flex justify-end gap-3 pt-6 border-t border-gray-200">
          <button
            onClick={() => onOpenChange(false)}
            className="px-6 py-2 text-sm border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={onDeleteEmployee}
            className="px-6 py-2 text-sm bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
          >
            Delete Employee
          </button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default DeleteEmployeeDialog;