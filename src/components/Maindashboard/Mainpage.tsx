"use client";
import React from 'react';
import { Shield, Users, UserPlus, UtensilsCrossed } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function CanteenManagement() {
  const router = useRouter();
  
  return (
    <div className="min-h-screen flex flex-col">
      {/* Hero Section with Background */}
      <div 
        className="relative bg-cover bg-center py-16 md:py-24 lg:py-32"
        style={{
          backgroundImage: 'linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url("https://grubhub-corp.lovable.app/assets/hero-canteen-DTFL6VEa.jpg")',
        }}
      >
        <div className="container mx-auto px-4 text-center">
          {/* Icon */}
          <div className="flex justify-center mb-6">
            <UtensilsCrossed className="w-16 h-16 md:w-20 md:h-20 text-white" />
          </div>
          
          {/* Title */}
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-3 md:mb-4">
            Canteen Management System
          </h1>
          
          {/* Subtitle */}
          <p className="text-base md:text-lg lg:text-xl text-gray-200">
            QR-based meal tracking & employee management
          </p>
        </div>
      </div>

      {/* Portal Selection Section */}
      <div className="flex-1 bg-gray-50 py-12 md:py-16 lg:py-20">
        <div className="container mx-auto px-4">
          {/* Section Header */}
          <div className="text-center mb-8 md:mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-2">
              Select Your Portal
            </h2>
            <p className="text-sm md:text-base text-gray-600">
              Choose the appropriate portal to access the system
            </p>
          </div>

          {/* Portal Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            
            {/* Admin Portal Card */}
            <div className="bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 p-6 md:p-8">
              <div className="flex justify-center mb-4">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center">
                  <Shield className="w-8 h-8 text-blue-600" />
                </div>
              </div>
              
              <h3 className="text-xl font-bold text-gray-800 text-center mb-2">
                Admin Portal
              </h3>
              
              <p className="text-sm text-gray-600 text-center mb-6">
                Manage employees, bookings, and system settings
              </p>
              
              <button 
                className="w-full bg-[#357C99] hover:bg-[#2d6680] text-white font-semibold py-3 px-6 rounded-md transition-colors duration-200 mb-6"
                onClick={() => router.push('/login')}
              >
                Access Admin Portal
              </button>
              
              <ul className="space-y-2 text-sm text-gray-600">
                <li className="flex items-start">
                  <span className="mr-2">•</span>
                  <span>Employee Management</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2">•</span>
                  <span>Attendance Tracking</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2">•</span>
                  <span>Reports & Analytics</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2">•</span>
                  <span>System Configuration</span>
                </li>
              </ul>
            </div>

            {/* Employee Portal Card */}
            <div className="bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 p-6 md:p-8">
              <div className="flex justify-center mb-4">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
                  <Users className="w-8 h-8 text-green-600" />
                </div>
              </div>
              
              <h3 className="text-xl font-bold text-gray-800 text-center mb-2">
                Employee Portal
              </h3>
              
              <p className="text-sm text-gray-600 text-center mb-6">
                Book meals and view your meal statistics
              </p>
              
              <button 
                className="w-full bg-[#357C99] hover:bg-[#2d6680] text-white font-semibold py-3 px-6 rounded-md transition-colors duration-200 mb-6"
                onClick={() => router.push('/employeelogin')}
              >
                Access Employee Portal
              </button>
              
              <ul className="space-y-2 text-sm text-gray-600">
                <li className="flex items-start">
                  <span className="mr-2">•</span>
                  <span>Book Daily/Monthly Meals</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2">•</span>
                  <span>View QR Code</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2">•</span>
                  <span>Check Meal History</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2">•</span>
                  <span>Payment Options</span>
                </li>
              </ul>
            </div>

            {/* Visitor Booking Card */}
            <div className="bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 p-6 md:p-8 md:col-span-2 lg:col-span-1">
              <div className="flex justify-center mb-4">
                <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center">
                  <UserPlus className="w-8 h-8 text-orange-600" />
                </div>
              </div>
              
              <h3 className="text-xl font-bold text-gray-800 text-center mb-2">
                Visitor Booking
              </h3>
              
              <p className="text-sm text-gray-600 text-center mb-6">
                Quick meal booking for visitors
              </p>
              
              <button 
                className="w-full bg-white hover:bg-[#F7941D] hover:text-white text-gray-800 font-semibold py-3 px-6 rounded-md border-2 border-gray-300 transition-colors duration-200 mb-6"
                onClick={() => router.push('/visitorbooking')}
              >
                Book as Visitor
              </button>
              
              <ul className="space-y-2 text-sm text-gray-600">
                <li className="flex items-start">
                  <span className="mr-2">•</span>
                  <span>Quick Registration</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2">•</span>
                  <span>Select Food Type</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2">•</span>
                  <span>Get QR Code</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2">•</span>
                  <span>Pay at Counter</span>
                </li>
              </ul>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}