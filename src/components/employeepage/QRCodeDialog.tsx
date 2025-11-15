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

interface QRCodeDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  selectedEmployee: Employee | null;
}

const QRCodeDialog: React.FC<QRCodeDialogProps> = ({
  open,
  onOpenChange,
  selectedEmployee
}) => {
  const getQRData = (emp: Employee) => {
    return JSON.stringify({
      employeeId: emp.id,
      name: emp.name,
      preferredCombo: emp.foodType.toLowerCase(),
      benefit: emp.benefit,
      qrCode: `${emp.id}-QR`
    });
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-center">Employee QR Code</DialogTitle>
          <p className="text-sm text-gray-600 text-center mt-1">
            Permanent QR code for {selectedEmployee?.name} ({selectedEmployee?.id})
          </p>
        </DialogHeader>
        <div className="flex flex-col items-center justify-center py-6">
          <div className="bg-white p-4 rounded-lg border-2 border-gray-200">
            <img 
              src={`https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=${encodeURIComponent(selectedEmployee ? getQRData(selectedEmployee) : '')}`}
              alt="QR Code"
              className="w-64 h-64"
            />
          </div>
          <div className="mt-6 text-center">
            <p className="text-lg font-semibold text-gray-900">{selectedEmployee?.name}</p>
            <p className="text-sm text-gray-600 mt-1">{selectedEmployee?.id}</p>
            <span className="inline-block mt-2 px-3 py-1 text-xs rounded-full font-medium bg-cyan-600 text-white">
              {selectedEmployee?.benefit}
            </span>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default QRCodeDialog;