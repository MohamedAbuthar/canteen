"use client";
import React, { useState, useEffect, useRef } from 'react';
import { LogIn, LogOut, Utensils, TrendingUp, Calendar } from 'lucide-react';

// Employee data from employee.tsx
const employeeData = {
  EMP001: { employeeId: 'EMP001', name: 'Rajesh Kumar', email: 'rajesh.kumar@company.com', phone: '+91 9876543210', department: 'Engineering', shift: 'morning', foodType: 'Veg', mealTypes: ['breakfast', 'lunch', 'snacks'], benefit: 'subsidized' },
  EMP002: { employeeId: 'EMP002', name: 'Priya Sharma', email: 'priya.sharma@company.com', phone: '+91 9876543211', department: 'Marketing', shift: 'morning', foodType: 'Non-Veg', mealTypes: ['breakfast', 'lunch'], benefit: 'free' },
  EMP003: { employeeId: 'EMP003', name: 'Amit Patel', email: 'amit.patel@company.com', phone: '+91 9876543212', department: 'HR', shift: 'afternoon', foodType: 'Veg', mealTypes: ['lunch', 'snacks', 'dinner'], benefit: 'subsidized' },
  EMP004: { employeeId: 'EMP004', name: 'Sneha Reddy', email: 'sneha.reddy@company.com', phone: '+91 9876543213', department: 'Finance', shift: 'morning', foodType: 'Non-Veg', mealTypes: ['breakfast', 'lunch', 'snacks'], benefit: 'free' },
  EMP005: { employeeId: 'EMP005', name: 'Vikram Singh', email: 'vikram.singh@company.com', phone: '+91 9876543214', department: 'Engineering', shift: 'night', foodType: 'Veg', mealTypes: ['dinner', 'snacks'], benefit: 'subsidized' },
  EMP006: { employeeId: 'EMP006', name: 'Anjali Desai', email: 'anjali.desai@company.com', phone: '+91 9876543215', department: 'Sales', shift: 'morning', foodType: 'Veg', mealTypes: ['lunch'], benefit: 'paid' },
  EMP007: { employeeId: 'EMP007', name: 'Arjun Nair', email: 'arjun.nair@company.com', phone: '+91 9876543216', department: 'Operations', shift: 'afternoon', foodType: 'Non-Veg', mealTypes: ['lunch', 'snacks', 'dinner'], benefit: 'free' },
  EMP008: { employeeId: 'EMP008', name: 'Meera Iyer', email: 'meera.iyer@company.com', phone: '+91 9876543217', department: 'Engineering', shift: 'morning', foodType: 'Veg', mealTypes: ['breakfast', 'lunch'], benefit: 'subsidized' },
  EMP009: { employeeId: 'EMP009', name: 'Karthik Reddy', email: 'karthik.reddy@company.com', phone: '+91 9876543218', department: 'Finance', shift: 'night', foodType: 'Non-Veg', mealTypes: ['dinner', 'snacks'], benefit: 'subsidized' },
  EMP010: { employeeId: 'EMP010', name: 'Divya Menon', email: 'divya.menon@company.com', phone: '+91 9876543219', department: 'HR', shift: 'afternoon', foodType: 'Veg', mealTypes: ['lunch', 'snacks'], benefit: 'free' },
  EMP011: { employeeId: 'EMP011', name: 'Rahul Verma', email: 'rahul.verma@company.com', phone: '+91 9876543220', department: 'Sales', shift: 'morning', foodType: 'Non-Veg', mealTypes: ['breakfast', 'lunch', 'snacks'], benefit: 'subsidized' },
  EMP012: { employeeId: 'EMP012', name: 'Lakshmi Pillai', email: 'lakshmi.pillai@company.com', phone: '+91 9876543221', department: 'Marketing', shift: 'morning', foodType: 'Veg', mealTypes: ['breakfast', 'lunch'], benefit: 'paid' }
};

// Weekly Menu
const weeklyMenu: any = {
  monday: {
    breakfast: { veg: ['Idli', 'Vada', 'Sambhar', 'Chutney', 'Tea/Coffee'], nonVeg: ['Egg Dosa', 'Sambhar', 'Chutney', 'Tea/Coffee'] },
    lunch: { veg: ['Dal Tadka', 'Paneer Curry', 'Roti (3)', 'Rice', 'Salad'], nonVeg: ['Chicken Curry', 'Dal', 'Roti (3)', 'Rice', 'Salad'] },
    snacks: { veg: ['Samosa', 'Tea/Coffee'], nonVeg: ['Chicken Puff', 'Tea/Coffee'] },
    dinner: { veg: ['Mixed Veg', 'Dal', 'Roti (3)', 'Rice'], nonVeg: ['Mutton Curry', 'Dal', 'Roti (3)', 'Rice'] }
  },
  tuesday: {
    breakfast: { veg: ['Poha', 'Jalebi', 'Tea/Coffee'], nonVeg: ['Egg Burji', 'Bread', 'Tea/Coffee'] },
    lunch: { veg: ['Rajma', 'Aloo Gobi', 'Roti (3)', 'Rice', 'Raita'], nonVeg: ['Fish Curry', 'Dal', 'Roti (3)', 'Rice', 'Raita'] },
    snacks: { veg: ['Veg Cutlet', 'Tea/Coffee'], nonVeg: ['Chicken Nuggets', 'Tea/Coffee'] },
    dinner: { veg: ['Chole', 'Bhature', 'Salad'], nonVeg: ['Chicken Biryani', 'Raita', 'Salad'] }
  },
  wednesday: {
    breakfast: { veg: ['Upma', 'Medu Vada', 'Chutney', 'Tea/Coffee'], nonVeg: ['Egg Omelette', 'Bread', 'Tea/Coffee'] },
    lunch: { veg: ['Kadhi', 'Aloo Paratha', 'Raita', 'Pickle'], nonVeg: ['Egg Curry', 'Dal', 'Roti (3)', 'Rice'] },
    snacks: { veg: ['Pakora', 'Tea/Coffee'], nonVeg: ['Chicken Sandwich', 'Tea/Coffee'] },
    dinner: { veg: ['Palak Paneer', 'Dal', 'Roti (3)', 'Rice'], nonVeg: ['Fish Fry', 'Dal', 'Roti (3)', 'Rice'] }
  },
  thursday: {
    breakfast: { veg: ['Dosa', 'Coconut Chutney', 'Sambhar', 'Tea/Coffee'], nonVeg: ['Egg Bhurji', 'Pav', 'Tea/Coffee'] },
    lunch: { veg: ['Chana Masala', 'Jeera Rice', 'Roti (3)', 'Salad'], nonVeg: ['Mutton Curry', 'Dal', 'Roti (3)', 'Rice'] },
    snacks: { veg: ['Bread Pakora', 'Tea/Coffee'], nonVeg: ['Chicken Cutlet', 'Tea/Coffee'] },
    dinner: { veg: ['Baingan Bharta', 'Dal', 'Roti (3)', 'Rice'], nonVeg: ['Chicken Tikka Masala', 'Naan (2)', 'Rice'] }
  },
  friday: {
    breakfast: { veg: ['Puri', 'Aloo Sabzi', 'Halwa', 'Tea/Coffee'], nonVeg: ['Egg Curry', 'Bread', 'Tea/Coffee'] },
    lunch: { veg: ['Dal Makhani', 'Veg Pulao', 'Raita', 'Papad'], nonVeg: ['Chicken Curry', 'Biryani', 'Raita', 'Salad'] },
    snacks: { veg: ['Aloo Tikki', 'Tea/Coffee'], nonVeg: ['Chicken Wings', 'Tea/Coffee'] },
    dinner: { veg: ['Mushroom Masala', 'Dal', 'Roti (3)', 'Rice'], nonVeg: ['Fish Curry', 'Dal', 'Roti (3)', 'Rice'] }
  },
  saturday: {
    breakfast: { veg: ['Paratha', 'Curd', 'Pickle', 'Tea/Coffee'], nonVeg: ['Egg Masala', 'Paratha', 'Tea/Coffee'] },
    lunch: { veg: ['Paneer Butter Masala', 'Naan (2)', 'Rice', 'Raita'], nonVeg: ['Butter Chicken', 'Naan (2)', 'Rice', 'Salad'] },
    snacks: { veg: ['Veg Spring Roll', 'Tea/Coffee'], nonVeg: ['Chicken Roll', 'Tea/Coffee'] },
    dinner: { veg: ['Aloo Matar', 'Dal', 'Roti (3)', 'Rice'], nonVeg: ['Chicken Kebab', 'Dal', 'Roti (3)', 'Rice'] }
  },
  sunday: {
    breakfast: { veg: ['Masala Dosa', 'Sambhar', 'Chutney', 'Tea/Coffee'], nonVeg: ['Chicken Sausage', 'Scrambled Eggs', 'Toast', 'Tea/Coffee'] },
    lunch: { veg: ['Special Thali', 'Veg Biryani', 'Raita', 'Papad', 'Sweet'], nonVeg: ['Special Thali', 'Chicken Biryani', 'Raita', 'Papad', 'Sweet'] },
    snacks: { veg: ['Veg Burger', 'Tea/Coffee'], nonVeg: ['Chicken Burger', 'Tea/Coffee'] },
    dinner: { veg: ['Veg Korma', 'Dal', 'Roti (3)', 'Rice'], nonVeg: ['Mutton Rogan Josh', 'Dal', 'Roti (3)', 'Rice'] }
  }
};

// QRCode component
const QRCode = ({ data }: { data: string }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const generateQR = async () => {
      if (canvasRef.current) {
        try {
          const script = document.createElement('script');
          script.src = 'https://cdnjs.cloudflare.com/ajax/libs/qrious/4.0.2/qrious.min.js';
          script.async = true;
          
          script.onload = () => {
            if (typeof (window as any).QRious !== 'undefined') {
              new (window as any).QRious({
                element: canvasRef.current,
                value: data,
                size: 220,
                level: 'M',
                background: '#ffffff',
                foreground: '#000000'
              });
            }
          };
          
          document.body.appendChild(script);
          
          return () => {
            document.body.removeChild(script);
          };
        } catch (error) {
          console.error('Error generating QR code:', error);
        }
      }
    };
    generateQR();
  }, [data]);

  return (
    <div className="bg-white p-4 sm:p-6 rounded-xl shadow-lg inline-block">
      <canvas ref={canvasRef} className="w-full h-auto" style={{ maxWidth: '220px' }} />
    </div>
  );
};

export default function EmployeePortal() {
  const [selectedId, setSelectedId] = useState('');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [activeTab, setActiveTab] = useState('Book Meal');
  const [currentEmployee, setCurrentEmployee] = useState<any>(null);
  const [selectedMealTypes, setSelectedMealTypes] = useState<string[]>([]);
  const [selectedFoodType, setSelectedFoodType] = useState<string>(''); // New state for selected food type
  const [paymentType, setPaymentType] = useState('One Day Payment');
  const [showNotification, setShowNotification] = useState(false);
  const [hasBookedMeal, setHasBookedMeal] = useState(false);
  const [statistics, setStatistics] = useState({
    totalMeals: 0, totalSpent: 0, thisMonthMeals: 0,
    mealHistory: [] as Array<{ date: string; mealType: string; items: string[]; amount: number; foodType: string; }>
  });

  const tabs = ['Book Meal', 'My QR Code', 'Statistics'];

  const getCurrentDay = () => {
    const days = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];
    return days[new Date().getDay()];
  };

  const getMenuItems = () => {
    if (selectedMealTypes.length === 0) return [];
    const currentDay = getCurrentDay();
    const preference = selectedFoodType?.toLowerCase() === 'veg' ? 'veg' : 'nonVeg';
    const allMenuItems: {mealType: string, items: string[]}[] = [];
    
    selectedMealTypes.forEach(mealType => {
      const items = weeklyMenu[currentDay]?.[mealType]?.[preference] || [];
      if (items.length > 0) allMenuItems.push({ mealType, items });
    });
    
    return allMenuItems;
  };

  const handleLogin = () => {
    if (selectedId && employeeData[selectedId as keyof typeof employeeData]) {
      const employee = employeeData[selectedId as keyof typeof employeeData];
      setCurrentEmployee(employee);
      setIsLoggedIn(true);
      setSelectedMealTypes(employee.mealTypes);
      setSelectedFoodType(employee.foodType); // Set default to employee's preference
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setSelectedId('');
    setCurrentEmployee(null);
    setActiveTab('Book Meal');
    setSelectedMealTypes([]);
    setSelectedFoodType('');
    setHasBookedMeal(false);
  };

  const handleMealTypeToggle = (mealType: string) => {
    setSelectedMealTypes(prev => prev.includes(mealType) 
      ? prev.filter(type => type !== mealType) 
      : [...prev, mealType]
    );
  };

  const handleFoodTypeChange = (foodType: string) => {
    setSelectedFoodType(foodType);
  };

  const handleBookMeal = () => {
    if (!selectedFoodType) {
      alert('Please select your meal type (Vegetarian or Non-Vegetarian)');
      return;
    }

    const baseAmount = currentEmployee?.benefit === 'free' ? 0 : (paymentType === 'One Day Payment' ? 40 : 880);
    const multiplier = selectedMealTypes.length;
    const amount = baseAmount * multiplier;
    const menuItemsByType = getMenuItems();
    const allItems: string[] = menuItemsByType.flatMap(section => section.items);

    const newMealHistory = {
      date: new Date().toLocaleDateString(),
      mealType: selectedMealTypes.join(', '),
      items: allItems,
      amount: amount,
      foodType: selectedFoodType
    };

    setStatistics(prev => ({
      totalMeals: prev.totalMeals + multiplier,
      totalSpent: prev.totalSpent + amount,
      thisMonthMeals: prev.thisMonthMeals + multiplier,
      mealHistory: [newMealHistory, ...prev.mealHistory]
    }));

    setHasBookedMeal(true);
    setShowNotification(true);
    setTimeout(() => {
      setShowNotification(false);
      setActiveTab('My QR Code');
    }, 2000);
  };

  const getQRData = () => {
    if (!currentEmployee) return '';
    const menuItemsByType = getMenuItems();
    const allItems: string[] = menuItemsByType.flatMap(section => section.items);

    const qrData = {
      employeeId: currentEmployee.employeeId,
      name: currentEmployee.name,
      foodType: selectedFoodType,
      benefit: currentEmployee.benefit,
      shift: currentEmployee.shift,
      mealTypes: selectedMealTypes,
      items: allItems,
      bookingTime: new Date().toISOString(),
      qrCode: `${currentEmployee.employeeId}-${Date.now()}`
    };
    
    return JSON.stringify(qrData);
  };

  const menuItemsByType = getMenuItems();

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen w-full bg-gray-100 flex items-center justify-center p-2 sm:p-4">
        <div className="w-full max-w-[400px] bg-white rounded-lg shadow-lg p-4 sm:p-6 md:p-8">
          <div className="text-center mb-4 sm:mb-6 md:mb-8">
            <h1 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-800 mb-1 sm:mb-2">Employee Portal</h1>
            <p className="text-[10px] sm:text-xs md:text-sm text-gray-600">Enter your Employee ID to access meal booking</p>
          </div>

          <div className="space-y-3 sm:space-y-4 md:space-y-6">
            <div>
              <label htmlFor="employee-id" className="block text-xs sm:text-sm font-medium text-gray-700 mb-1 sm:mb-2">Employee ID</label>
              <div className="relative">
                <select id="employee-id" value={selectedId} onChange={(e) => setSelectedId(e.target.value)} className="w-full px-2 sm:px-3 md:px-4 py-2 sm:py-2.5 md:py-3 text-xs sm:text-sm md:text-base border border-gray-300 rounded-md bg-white text-gray-700 appearance-none cursor-pointer focus:outline-none focus:ring-2 focus:ring-gray-300 focus:border-transparent">
                  <option value="">Select your Employee ID</option>
                  {Object.keys(employeeData).map(id => (
                    <option key={id} value={id}>{id} - {employeeData[id as keyof typeof employeeData].name}</option>
                  ))}
                </select>
                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 sm:px-3 text-gray-700">
                  <svg className="fill-current h-3 w-3 sm:h-4 sm:w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
                    <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" />
                  </svg>
                </div>
              </div>
            </div>

            <button type="button" onClick={handleLogin} disabled={!selectedId} className="w-full bg-[#357C99] hover:bg-[#2d6a82] disabled:bg-gray-400 disabled:cursor-not-allowed text-white font-medium py-2 sm:py-2.5 md:py-3 px-3 sm:px-4 rounded-md transition-colors duration-200 flex items-center justify-center gap-1 sm:gap-2 text-xs sm:text-sm md:text-base focus:outline-none focus:ring-2 focus:ring-teal-500 focus:ring-offset-2">
              <LogIn className="w-3 h-3 sm:w-4 sm:h-4 md:w-5 md:h-5" /> Login
            </button>

            <div className="text-center pt-1 sm:pt-2">
              <p className="text-[10px] sm:text-xs md:text-sm text-gray-600">Need help? <a href="#" className="text-gray-600 hover:text-teal-700 hover:underline">Contact HR department</a></p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen w-full bg-gray-50">
      {/* Header */}
      <div className="bg-gray border-b border-gray-50">
        <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8 py-3 sm:py-4 md:py-5">
          <div className="flex justify-between items-start sm:items-center">
            <div>
              <h1 className="text-base sm:text-lg md:text-xl lg:text-2xl font-bold text-gray-900">Welcome, {currentEmployee?.name}</h1>
              <p className="text-[10px] sm:text-xs md:text-sm text-gray-600 mt-0.5">
                {currentEmployee?.employeeId} | {currentEmployee?.department} | {currentEmployee?.shift} Shift
              </p>
            </div>
            <button onClick={handleLogout} className="flex items-center gap-1 sm:gap-1.5 px-2 sm:px-3 md:px-4 py-1.5 sm:py-2 text-[10px] sm:text-xs md:text-sm border border-gray-300 hover:bg-gray-50 text-gray-700 rounded-md transition-colors">
              <LogOut className="w-3 h-3 sm:w-3.5 sm:h-3.5 md:w-4 md:h-4" /> Logout
            </button>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-gray-50 border-b border-gray-50">
        <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
          <div className="flex gap-1 p-1">
            {tabs.map((tab) => (
              <button key={tab} onClick={() => setActiveTab(tab)} className={`flex-1 px-3 sm:px-4 py-3 sm:py-3.5 md:py-4 text-[11px] sm:text-xs md:text-sm font-medium transition-colors whitespace-nowrap ${
                activeTab === tab ? 'bg-white text-gray-900 border-b-2 border-gray-100' : 'text-gray-500 hover:text-gray-700'
              }`}>{tab}</button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8 py-4 sm:py-6 md:py-8">
        {activeTab === 'Book Meal' && (
          <div className="max-w-4xl mx-auto">
            <div className="bg-white rounded-lg border border-gray-200 p-4 sm:p-6 md:p-8">
              <h2 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900 mb-1 sm:mb-2">Book Your Meal</h2>
              <p className="text-[11px] sm:text-xs md:text-sm text-gray-600 mb-5 sm:mb-6 md:mb-8">Available meal types for your {currentEmployee?.shift} shift</p>

              <div className="space-y-5 sm:space-y-6">
                {/* Info Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
                  <div className="border border-gray-200 rounded-lg p-3 sm:p-4">
                    <label className="block text-[10px] sm:text-xs text-gray-600 mb-2">Default Preference</label>
                    <span className="inline-block px-3 py-1 bg-gray-100 text-[#357C99] text-[11px] sm:text-xs font-medium rounded-full">
                      {currentEmployee?.foodType === 'Veg' ? 'Vegetarian' : 'Non-Vegetarian'}
                    </span>
                  </div>

                  <div className="border border-gray-200 rounded-lg p-3 sm:p-4">
                    <label className="block text-[10px] sm:text-xs text-gray-600 mb-2">Benefit Type</label>
                    <span className="inline-block px-3 py-1 bg-[#357C99] text-white text-[11px] sm:text-xs font-medium rounded-full lowercase">
                      {currentEmployee?.benefit}
                    </span>
                  </div>

                  <div className="border border-gray-200 rounded-lg p-3 sm:p-4">
                    <label className="block text-[10px] sm:text-xs text-gray-600 mb-2">Shift</label>
                    <span className="inline-block px-3 py-1 bg-gray-100 text-gray-700 text-[11px] sm:text-xs font-medium rounded-full capitalize">
                      {currentEmployee?.shift}
                    </span>
                  </div>
                </div>

                {/* Food Type Selection - NEW SECTION */}
                <div>
                  <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-3">
                    Choose Your Meal Type for Today
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                    <label className="cursor-pointer">
                      <input 
                        type="radio" 
                        name="foodType" 
                        value="Veg" 
                        checked={selectedFoodType === 'Veg'} 
                        onChange={(e) => handleFoodTypeChange(e.target.value)} 
                        className="peer sr-only" 
                      />
                      <div className={`border-2 rounded-lg p-4 sm:p-5 transition-all ${
                        selectedFoodType === 'Veg' ? 'border-green-500 bg-green-50' : 'border-gray-300 hover:border-green-300'
                      }`}>
                        <div className="flex items-center gap-3 sm:gap-4">
                          <div className="w-5 h-5 sm:w-6 sm:h-6 rounded-full border-2 border-gray-300 peer-checked:border-green-500 flex items-center justify-center">
                            {selectedFoodType === 'Veg' && <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-green-500"></div>}
                          </div>
                          <div>
                            <span className="text-sm sm:text-base md:text-lg font-semibold text-gray-700">Vegetarian</span>
                            <p className="text-[10px] sm:text-xs text-gray-600 mt-1">Pure vegetarian meals with no meat products</p>
                          </div>
                        </div>
                      </div>
                    </label>

                    <label className="cursor-pointer">
                      <input 
                        type="radio" 
                        name="foodType" 
                        value="Non-Veg" 
                        checked={selectedFoodType === 'Non-Veg'} 
                        onChange={(e) => handleFoodTypeChange(e.target.value)} 
                        className="peer sr-only" 
                      />
                      <div className={`border-2 rounded-lg p-4 sm:p-5 transition-all ${
                        selectedFoodType === 'Non-Veg' ? 'border-red-500 bg-red-50' : 'border-gray-300 hover:border-red-300'
                      }`}>
                        <div className="flex items-center gap-3 sm:gap-4">
                          <div className="w-5 h-5 sm:w-6 sm:h-6 rounded-full border-2 border-gray-300 peer-checked:border-red-500 flex items-center justify-center">
                            {selectedFoodType === 'Non-Veg' && <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-red-500"></div>}
                          </div>
                          <div>
                            <span className="text-sm sm:text-base md:text-lg font-semibold text-gray-700">Non-Vegetarian</span>
                            <p className="text-[10px] sm:text-xs text-gray-600 mt-1">Meals including chicken, fish, and other meat products</p>
                          </div>
                        </div>
                      </div>
                    </label>
                  </div>
                  {!selectedFoodType && (
                    <p className="text-red-500 text-xs mt-2">Please select your meal type to continue</p>
                  )}
                </div>

                {/* Meal Type Selection */}
                {selectedFoodType && (
                  <div>
                    <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-3">
                      Available Meal Types for {currentEmployee?.shift} Shift
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
                      {currentEmployee?.mealTypes.map((type: string) => (
                        <label key={type} className="cursor-pointer">
                          <input type="checkbox" name="mealType" value={type} checked={selectedMealTypes.includes(type)} onChange={() => handleMealTypeToggle(type)} className="peer sr-only" />
                          <div className={`border-2 rounded-lg p-3 sm:p-4 flex items-center gap-2 sm:gap-3 transition-all ${
                            selectedMealTypes.includes(type) ? 'border-[#357C99] bg-gray-50' : 'border-gray-300'
                          }`}>
                            <div className={`w-4 h-4 sm:w-5 sm:h-5 rounded border-2 flex items-center justify-center ${
                              selectedMealTypes.includes(type) ? 'border-[#357C99] bg-[#357C99]' : 'border-gray-300'
                            }`}>
                              {selectedMealTypes.includes(type) && (
                                <svg className="w-2 h-2 sm:w-3 sm:h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                                </svg>
                              )}
                            </div>
                            <span className="text-xs sm:text-sm md:text-base font-medium text-gray-700 capitalize">{type}</span>
                          </div>
                        </label>
                      ))}
                    </div>
                  </div>
                )}

                {/* Menu Items Preview */}
                {selectedMealTypes.length > 0 && selectedFoodType && (
                  <div className="border border-gray-200 rounded-lg p-4 sm:p-6">
                    <h3 className="text-sm sm:text-base md:text-lg font-semibold text-gray-900 mb-1">
                      Your {selectedFoodType === 'Veg' ? 'Vegetarian' : 'Non-Vegetarian'} Combo Menu
                    </h3>
                    <p className="text-[10px] sm:text-xs text-gray-600 mb-4">All items are included in your combo meal</p>
                    
                    {menuItemsByType.length > 0 ? (
                      <div className="space-y-4">
                        {menuItemsByType.map((menuSection, sectionIndex) => (
                          <div key={sectionIndex} className="border border-gray-200 rounded-lg p-3 sm:p-4">
                            <h4 className="text-xs sm:text-sm font-semibold text-gray-800 mb-2 capitalize">{menuSection.mealType} Combo Includes:</h4>
                            <div className="flex flex-wrap gap-2">
                              {menuSection.items.map((item: string, itemIndex: number) => (
                                <span key={`${menuSection.mealType}-${itemIndex}`} className="px-2 sm:px-3 py-1 bg-gray-100 text-gray-700 text-[10px] sm:text-xs rounded-full">{item}</span>
                              ))}
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="text-center py-8"><p className="text-gray-500 text-sm">No menu items available for the selected meal types today.</p></div>
                    )}
                  </div>
                )}

                {/* Payment Type Section */}
                {selectedMealTypes.length > 0 && selectedFoodType && (currentEmployee?.benefit === 'free' ? (
                  <div className="bg-green-50 border border-green-200 rounded-lg p-3 sm:p-4">
                    <p className="text-[11px] sm:text-xs md:text-sm text-green-800">✓ Your meals are FREE! No payment required.</p>
                  </div>
                ) : (
                  <div>
                    <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-3">Payment Type</label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                      <label className="cursor-pointer">
                        <input type="radio" name="paymentType" value="One Day Payment" checked={paymentType === 'One Day Payment'} onChange={(e) => setPaymentType(e.target.value)} className="peer sr-only" />
                        <div className="border-2 border-gray-300 peer-checked:border-[#357C99] peer-checked:bg-white rounded-lg p-3 sm:p-4 transition-all">
                          <div className="flex items-center gap-2 sm:gap-3 mb-1">
                            <div className="w-4 h-4 sm:w-5 sm:h-5 rounded-full border-2 border-gray-300 peer-checked:border-[#357C99] flex items-center justify-center">
                              {paymentType === 'One Day Payment' && <div className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-[#357C99]"></div>}
                            </div>
                            <span className="text-xs sm:text-sm md:text-base font-medium text-gray-700">One Day Payment</span>
                          </div>
                          <p className="text-[10px] sm:text-xs text-gray-600 ml-6 sm:ml-8">₹{40 * selectedMealTypes.length} per day ({selectedMealTypes.length} meals)</p>
                        </div>
                      </label>

                      <label className="cursor-pointer">
                        <input type="radio" name="paymentType" value="Monthly Payment" checked={paymentType === 'Monthly Payment'} onChange={(e) => setPaymentType(e.target.value)} className="peer sr-only" />
                        <div className="border-2 border-gray-300 peer-checked:border-[#357C99] peer-checked:bg-white rounded-lg p-3 sm:p-4 transition-all">
                          <div className="flex items-center gap-2 sm:gap-3 mb-1">
                            <div className="w-4 h-4 sm:w-5 sm:h-5 rounded-full border-2 border-gray-300 peer-checked:border-[#357C99] flex items-center justify-center">
                              {paymentType === 'Monthly Payment' && <div className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-[#357C99]"></div>}
                            </div>
                            <span className="text-xs sm:text-sm md:text-base font-medium text-gray-700">Monthly Payment</span>
                          </div>
                          <p className="text-[10px] sm:text-xs text-gray-600 ml-6 sm:ml-8">₹{880 * selectedMealTypes.length} per month ({selectedMealTypes.length} meals/day)</p>
                        </div>
                      </label>
                    </div>
                  </div>
                ))}

                {/* Book Button */}
                {selectedMealTypes.length > 0 && selectedFoodType && (
                  <button onClick={handleBookMeal} className="w-full bg-[#357C99] hover:bg-[#2d6a82] text-white font-medium py-3 sm:py-3.5 rounded-lg transition-colors text-xs sm:text-sm md:text-base flex items-center justify-center gap-2">
                    <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                    </svg>
                    {currentEmployee?.benefit === 'free' ? `Book ${selectedMealTypes.length} Meal(s)` : `Book & Pay ${paymentType === 'One Day Payment' ? `₹${40 * selectedMealTypes.length}` : `₹${880 * selectedMealTypes.length}`}`}
                  </button>
                )}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'My QR Code' && (
          <div className="max-w-4xl mx-auto">
            <div className="bg-white rounded-lg border border-gray-200 p-4 sm:p-6 md:p-8">
              <div className="flex items-center gap-2 mb-1 sm:mb-2">
                <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8h2a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1zm12 0h2a1 1 0 001-1V5a1 1 0 00-1-1h-2a1 1 0 00-1 1v2a1 1 0 001 1zM5 20h2a1 1 0 001-1v-2a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1z" />
                </svg>
                <h2 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900">Your QR Code</h2>
              </div>
              <p className="text-[11px] sm:text-xs md:text-sm text-gray-600 mb-6 sm:mb-8 md:mb-10">
                {hasBookedMeal ? "Show this QR code at the canteen for check-in" : "Book a meal first to generate your QR code"}
              </p>

              <div className="flex flex-col items-center">
                {hasBookedMeal ? (
                  <>
                    <QRCode data={getQRData()} />
                    <div className="mt-6 sm:mt-8 text-center">
                      <p className="text-base sm:text-lg md:text-xl font-bold text-gray-900 mb-1 sm:mb-2">{currentEmployee?.name}</p>
                      <p className="text-xs sm:text-sm md:text-base text-gray-600 mb-3 sm:mb-4">{currentEmployee?.employeeId} | {currentEmployee?.shift} Shift</p>
                      <div className="flex justify-center gap-2">
                        <span className={`inline-block px-3 py-1 text-[11px] sm:text-xs font-medium rounded-full ${
                          selectedFoodType === 'Veg' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                        }`}>
                          {selectedFoodType === 'Veg' ? 'Vegetarian' : 'Non-Vegetarian'}
                        </span>
                        <span className="inline-block px-3 py-1 bg-gray-100 text-gray-700 text-[11px] sm:text-xs font-medium rounded-full lowercase">{currentEmployee?.benefit}</span>
                        <span className="inline-block px-3 py-1 bg-gray-100 text-gray-700 text-[11px] sm:text-xs font-medium rounded-full capitalize">{currentEmployee?.shift} Shift</span>
                      </div>
                      <div className="mt-4 p-3 bg-blue-50 rounded-lg">
                        <p className="text-xs sm:text-sm text-blue-800"><strong>Meals:</strong> {selectedMealTypes.map(type => type.charAt(0).toUpperCase() + type.slice(1)).join(', ')}</p>
                        <p className="text-xs sm:text-sm text-blue-800"><strong>Items:</strong> {menuItemsByType.flatMap(section => section.items).join(', ')}</p>
                      </div>
                    </div>
                  </>
                ) : (
                  <div className="text-center py-8">
                    <div className="w-32 h-32 bg-gray-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                      <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8h2a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1zm12 0h2a1 1 0 001-1V5a1 1 0 00-1-1h-2a1 1 0 00-1 1v2a1 1 0 001 1zM5 20h2a1 1 0 001-1v-2a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1z" />
                      </svg>
                    </div>
                    <p className="text-gray-500 text-sm mb-4">No QR Code Available</p>
                    <button onClick={() => setActiveTab('Book Meal')} className="bg-[#357C99] text-white px-4 py-2 rounded-lg text-sm hover:bg-[#2d6a82] transition-colors">Book a Meal First</button>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'Statistics' && (
          <div className="max-w-4xl mx-auto space-y-4 sm:space-y-6">
            {/* Stats Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
              <div className="bg-white rounded-lg border border-gray-200 p-4 sm:p-5 md:p-6">
                <div className="flex items-center justify-between mb-2 sm:mb-3"><span className="text-[11px] sm:text-xs md:text-sm text-gray-600">Total Meals</span><Utensils className="w-4 h-4 sm:w-5 sm:h-5 text-gray-400" /></div>
                <p className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-1">{statistics.totalMeals}</p>
                <p className="text-[10px] sm:text-xs text-gray-500">All time</p>
              </div>
              <div className="bg-white rounded-lg border border-gray-200 p-4 sm:p-5 md:p-6">
                <div className="flex items-center justify-between mb-2 sm:mb-3"><span className="text-[11px] sm:text-xs md:text-sm text-gray-600">Total Spent</span><TrendingUp className="w-4 h-4 sm:w-5 sm:h-5 text-gray-400" /></div>
                <p className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-1">₹{statistics.totalSpent}</p>
                <p className="text-[10px] sm:text-xs text-gray-500">All time</p>
              </div>
              <div className="bg-white rounded-lg border border-gray-200 p-4 sm:p-5 md:p-6">
                <div className="flex items-center justify-between mb-2 sm:mb-3"><span className="text-[11px] sm:text-xs md:text-sm text-gray-600">This Month</span><Calendar className="w-4 h-4 sm:w-5 sm:h-5 text-gray-400" /></div>
                <p className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-1">{statistics.thisMonthMeals}</p>
                <p className="text-[10px] sm:text-xs text-gray-500">Meals consumed</p>
              </div>
            </div>

            {/* Recent History */}
            <div className="bg-white rounded-lg border border-gray-200 p-4 sm:p-6 md:p-8">
              <h2 className="text-base sm:text-lg md:text-xl font-bold text-gray-900 mb-1 sm:mb-2">Recent Meal History</h2>
              <p className="text-[11px] sm:text-xs md:text-sm text-gray-600 mb-6 sm:mb-8">Your recent canteen visits</p>

              {statistics.mealHistory.length > 0 ? (
                <div className="space-y-4">
                  {statistics.mealHistory.map((history, index) => (
                    <div key={index} className="border border-gray-200 rounded-lg p-4">
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <h3 className="font-semibold text-gray-900 capitalize">{history.mealType}</h3>
                          <p className="text-xs text-gray-600">{history.date}</p>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                            history.foodType === 'Veg' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                          }`}>
                            {history.foodType}
                          </span>
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${history.amount === 0 ? 'bg-green-100 text-green-800' : 'bg-blue-100 text-blue-800'}`}>
                            {history.amount === 0 ? 'FREE' : `₹${history.amount}`}
                          </span>
                        </div>
                      </div>
                      <div className="text-sm text-gray-700"><strong>Items:</strong> {history.items.join(', ')}</div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8 sm:py-12 md:py-16"><p className="text-xs sm:text-sm md:text-base text-gray-500">No meal history found. Book your first meal!</p></div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Notification Toast */}
      {showNotification && (
        <div className="fixed bottom-6 right-6 z-50 animate-slide-in w-[90%] max-w-md sm:w-auto">
          <div className="bg-white rounded-lg shadow-2xl border border-gray-200 p-4">
            <div className="flex items-start gap-3">
              <div className="flex-shrink-0">
                <div className="w-8 h-8 sm:w-10 sm:h-10 bg-green-100 rounded-full flex items-center justify-center">
                  <svg className="w-5 h-5 sm:w-6 sm:h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="text-sm font-semibold text-gray-900 mb-0.5">Meal Booked Successfully</h3>
                <p className="text-xs text-gray-600 break-words mb-2">
                  {selectedMealTypes.map(type => type.charAt(0).toUpperCase() + type.slice(1)).join(', ')} booked for {new Date().toLocaleDateString()} - {selectedFoodType === 'Veg' ? 'Vegetarian' : 'Non-Vegetarian'} - {currentEmployee?.benefit === 'free' ? 'Free' : `${paymentType} (${paymentType === 'One Day Payment' ? `₹${40 * selectedMealTypes.length}` : `₹${880 * selectedMealTypes.length}`})`}
                </p>
                <div className="text-xs text-gray-600"><strong>Items:</strong> {menuItemsByType.flatMap(section => section.items).join(', ')}</div>
              </div>
              <button onClick={() => setShowNotification(false)} className="flex-shrink-0 text-gray-400 hover:text-gray-600 transition-colors ml-2">
                <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      )}

      <style jsx>{`
        @keyframes slide-in { from { transform: translateX(100%); opacity: 0; } to { transform: translateX(0); opacity: 1; } }
        .animate-slide-in { animation: slide-in 0.3s ease-out; }
      `}</style>
    </div>
  );
}