'use client';
import React, { useState } from 'react';
import { UserPlus, CreditCard, QrCode, AlertCircle } from 'lucide-react';

interface BookingData {
  id: string;
  name: string;
  phone: string;
  mealTypes: string[];
  foodType: 'veg' | 'non-veg';
  amount: number;
  timestamp: string;
}

// Weekly Menu data from settings.tsx
const weeklyMenu: any = {
  monday: {
    breakfast: {
      veg: ['Idli', 'Vada', 'Sambhar', 'Chutney', 'Tea/Coffee'],
      nonVeg: ['Egg Dosa', 'Sambhar', 'Chutney', 'Tea/Coffee']
    },
    lunch: {
      veg: ['Dal Tadka', 'Paneer Curry', 'Roti (3)', 'Rice', 'Salad'],
      nonVeg: ['Chicken Curry', 'Dal', 'Roti (3)', 'Rice', 'Salad']
    },
    snacks: {
      veg: ['Samosa', 'Tea/Coffee'],
      nonVeg: ['Chicken Puff', 'Tea/Coffee']
    },
    dinner: {
      veg: ['Mixed Veg', 'Dal', 'Roti (3)', 'Rice'],
      nonVeg: ['Mutton Curry', 'Dal', 'Roti (3)', 'Rice']
    }
  },
  tuesday: {
    breakfast: {
      veg: ['Poha', 'Jalebi', 'Tea/Coffee'],
      nonVeg: ['Egg Burji', 'Bread', 'Tea/Coffee']
    },
    lunch: {
      veg: ['Rajma', 'Aloo Gobi', 'Roti (3)', 'Rice', 'Raita'],
      nonVeg: ['Fish Curry', 'Dal', 'Roti (3)', 'Rice', 'Raita']
    },
    snacks: {
      veg: ['Veg Cutlet', 'Tea/Coffee'],
      nonVeg: ['Chicken Nuggets', 'Tea/Coffee']
    },
    dinner: {
      veg: ['Chole', 'Bhature', 'Salad'],
      nonVeg: ['Chicken Biryani', 'Raita', 'Salad']
    }
  },
  wednesday: {
    breakfast: {
      veg: ['Upma', 'Medu Vada', 'Chutney', 'Tea/Coffee'],
      nonVeg: ['Egg Omelette', 'Bread', 'Tea/Coffee']
    },
    lunch: {
      veg: ['Kadhi', 'Aloo Paratha', 'Raita', 'Pickle'],
      nonVeg: ['Egg Curry', 'Dal', 'Roti (3)', 'Rice']
    },
    snacks: {
      veg: ['Pakora', 'Tea/Coffee'],
      nonVeg: ['Chicken Sandwich', 'Tea/Coffee']
    },
    dinner: {
      veg: ['Palak Paneer', 'Dal', 'Roti (3)', 'Rice'],
      nonVeg: ['Fish Fry', 'Dal', 'Roti (3)', 'Rice']
    }
  },
  thursday: {
    breakfast: {
      veg: ['Dosa', 'Coconut Chutney', 'Sambhar', 'Tea/Coffee'],
      nonVeg: ['Egg Bhurji', 'Pav', 'Tea/Coffee']
    },
    lunch: {
      veg: ['Chana Masala', 'Jeera Rice', 'Roti (3)', 'Salad'],
      nonVeg: ['Mutton Curry', 'Dal', 'Roti (3)', 'Rice']
    },
    snacks: {
      veg: ['Bread Pakora', 'Tea/Coffee'],
      nonVeg: ['Chicken Cutlet', 'Tea/Coffee']
    },
    dinner: {
      veg: ['Baingan Bharta', 'Dal', 'Roti (3)', 'Rice'],
      nonVeg: ['Chicken Tikka Masala', 'Naan (2)', 'Rice']
    }
  },
  friday: {
    breakfast: {
      veg: ['Puri', 'Aloo Sabzi', 'Halwa', 'Tea/Coffee'],
      nonVeg: ['Egg Curry', 'Bread', 'Tea/Coffee']
    },
    lunch: {
      veg: ['Dal Makhani', 'Veg Pulao', 'Raita', 'Papad'],
      nonVeg: ['Chicken Curry', 'Biryani', 'Raita', 'Salad']
    },
    snacks: {
      veg: ['Aloo Tikki', 'Tea/Coffee'],
      nonVeg: ['Chicken Wings', 'Tea/Coffee']
    },
    dinner: {
      veg: ['Mushroom Masala', 'Dal', 'Roti (3)', 'Rice'],
      nonVeg: ['Fish Curry', 'Dal', 'Roti (3)', 'Rice']
    }
  },
  saturday: {
    breakfast: {
      veg: ['Paratha', 'Curd', 'Pickle', 'Tea/Coffee'],
      nonVeg: ['Egg Masala', 'Paratha', 'Tea/Coffee']
    },
    lunch: {
      veg: ['Paneer Butter Masala', 'Naan (2)', 'Rice', 'Raita'],
      nonVeg: ['Butter Chicken', 'Naan (2)', 'Rice', 'Salad']
    },
    snacks: {
      veg: ['Veg Spring Roll', 'Tea/Coffee'],
      nonVeg: ['Chicken Roll', 'Tea/Coffee']
    },
    dinner: {
      veg: ['Aloo Matar', 'Dal', 'Roti (3)', 'Rice'],
      nonVeg: ['Chicken Kebab', 'Dal', 'Roti (3)', 'Rice']
    }
  },
  sunday: {
    breakfast: {
      veg: ['Masala Dosa', 'Sambhar', 'Chutney', 'Tea/Coffee'],
      nonVeg: ['Chicken Sausage', 'Scrambled Eggs', 'Toast', 'Tea/Coffee']
    },
    lunch: {
      veg: ['Special Thali', 'Veg Biryani', 'Raita', 'Papad', 'Sweet'],
      nonVeg: ['Special Thali', 'Chicken Biryani', 'Raita', 'Papad', 'Sweet']
    },
    snacks: {
      veg: ['Veg Burger', 'Tea/Coffee'],
      nonVeg: ['Chicken Burger', 'Tea/Coffee']
    },
    dinner: {
      veg: ['Veg Korma', 'Dal', 'Roti (3)', 'Rice'],
      nonVeg: ['Mutton Rogan Josh', 'Dal', 'Roti (3)', 'Rice']
    }
  }
};

const VisitorMealBooking = () => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [selectedMealTypes, setSelectedMealTypes] = useState<string[]>([]);
  const [foodType, setFoodType] = useState<'veg' | 'non-veg'>('veg');
  const [showSuccess, setShowSuccess] = useState(false);
  const [showQR, setShowQR] = useState(false);
  const [bookingData, setBookingData] = useState<BookingData | null>(null);

  // Get current day
  const getCurrentDay = () => {
    const days = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];
    return days[new Date().getDay()];
  };

  // Get menu items based on selected meal types and food type for current day
  const getMenuItems = () => {
    if (selectedMealTypes.length === 0) return [];
    
    const currentDay = getCurrentDay();
    const preference = foodType === 'veg' ? 'veg' : 'nonVeg';
    const allMenuItems: {mealType: string, items: string[]}[] = [];
    
    selectedMealTypes.forEach(mealType => {
      const items = weeklyMenu[currentDay]?.[mealType]?.[preference] || [];
      if (items.length > 0) {
        allMenuItems.push({
          mealType,
          items
        });
      }
    });
    
    return allMenuItems;
  };

  // Calculate amount based on number of selected meal types
  const calculateAmount = () => {
    // Fixed price per meal type combo
    const pricePerMeal = 40; // ₹40 per meal type combo
    return pricePerMeal * selectedMealTypes.length;
  };

  const amount = calculateAmount();
  const menuItemsByType = getMenuItems();

  const handleMealTypeToggle = (mealType: string) => {
    setSelectedMealTypes(prev => {
      if (prev.includes(mealType)) {
        return prev.filter(type => type !== mealType);
      } else {
        return [...prev, mealType];
      }
    });
  };

  const generateQRCode = (data: string) => {
    return `https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=${encodeURIComponent(data)}`;
  };

  const handleBookMeal = () => {
    if (!name.trim() || !phone.trim() || phone.length !== 10 || selectedMealTypes.length === 0) {
      alert('Please enter valid details and select at least one meal type');
      return;
    }

    const booking: BookingData = {
      id: `VISITOR-${Date.now()}`,
      name: name.trim(),
      phone: phone.trim(),
      mealTypes: selectedMealTypes,
      foodType,
      amount,
      timestamp: new Date().toISOString()
    };

    setBookingData(booking);
    setShowSuccess(true);
    
    setTimeout(() => {
      setShowSuccess(false);
      setShowQR(true);
    }, 1000);
  };

  const handleBookAnother = () => {
    setName('');
    setPhone('');
    setSelectedMealTypes([]);
    setFoodType('veg');
    setShowQR(false);
    setBookingData(null);
  };

  if (showQR && bookingData) {
    const qrData = JSON.stringify(bookingData);
    
    return (
      <div className="min-h-screen bg-gray-50 p-3 sm:p-4 md:p-6 flex items-center justify-center">
        <div className="w-full max-w-md sm:max-w-lg md:max-w-2xl bg-white rounded-2xl sm:rounded-3xl shadow-lg p-4 sm:p-6 md:p-8 lg:p-12 mx-2 sm:mx-4">
          <div className="flex flex-col items-center">
            <div className="w-16 h-16 sm:w-20 sm:h-20 bg-blue-100 rounded-full flex items-center justify-center mb-4 sm:mb-6">
              <UserPlus className="w-8 h-8 sm:w-10 sm:h-10 text-blue-600" />
            </div>
            
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-2 text-center">
              Visitor Meal Booking
            </h1>
            <p className="text-gray-500 text-sm sm:text-base mb-6 sm:mb-8 text-center">Book your meal at our canteen</p>

            <div className="bg-white rounded-xl sm:rounded-2xl shadow-md p-4 sm:p-6 mb-4 sm:mb-6 w-full max-w-xs sm:max-w-sm md:max-w-md">
              <img 
                src={generateQRCode(qrData)} 
                alt="Booking QR Code"
                className="w-full h-auto"
              />
            </div>

            <div className="text-center mb-4">
              <div className="flex items-center gap-2 justify-center mb-2">
                <span className="font-semibold text-base sm:text-lg">{bookingData.name}</span>
              </div>
              <p className="text-gray-600 text-base sm:text-lg mb-2">{bookingData.phone}</p>
              <p className="text-gray-500 text-sm capitalize">
                {bookingData.mealTypes.map(type => type.charAt(0).toUpperCase() + type.slice(1)).join(', ')} • {bookingData.foodType === 'veg' ? 'Vegetarian' : 'Non-Vegetarian'}
              </p>
            </div>
            
            <div className="flex flex-wrap gap-2 sm:gap-3 mb-4 sm:mb-6 justify-center">
              {bookingData.mealTypes.map(type => (
                <span key={type} className="px-3 py-1 sm:px-4 sm:py-2 bg-blue-600 text-white rounded-full text-xs sm:text-sm font-medium capitalize">
                  {type}
                </span>
              ))}
              <span className={`px-3 py-1 sm:px-4 sm:py-2 rounded-full text-xs sm:text-sm font-medium ${
                bookingData.foodType === 'veg' 
                  ? 'bg-green-600 text-white' 
                  : 'bg-red-600 text-white'
              }`}>
                {bookingData.foodType === 'veg' ? 'Vegetarian' : 'Non-Veg'}
              </span>
              <span className="px-3 py-1 sm:px-4 sm:py-2 bg-gray-100 text-gray-800 rounded-full text-xs sm:text-sm font-semibold">
                ₹{bookingData.amount}
              </span>
            </div>

            {/* Menu Items Preview */}
            {menuItemsByType.length > 0 && (
              <div className="w-full max-w-sm mb-4">
                <h4 className="text-sm font-semibold text-gray-900 mb-2">Your Combo Includes:</h4>
                <div className="space-y-3">
                  {menuItemsByType.map((menuSection, sectionIndex) => (
                    <div key={sectionIndex} className="border border-gray-200 rounded-lg p-3">
                      <h5 className="text-xs font-semibold text-gray-800 mb-2 capitalize">
                        {menuSection.mealType}:
                      </h5>
                      <div className="flex flex-wrap gap-1">
                        {menuSection.items.map((item, itemIndex) => (
                          <span key={itemIndex} className="px-2 py-1 bg-gray-100 text-gray-700 text-[10px] rounded">
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="w-full bg-yellow-50 border border-yellow-200 rounded-lg sm:rounded-xl p-3 sm:p-4 mb-4 sm:mb-6">
              <div className="flex gap-2 sm:gap-3">
                <AlertCircle className="w-4 h-4 sm:w-5 sm:h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
                <p className="text-yellow-800 text-xs sm:text-sm">
                  Show this QR code at the counter and make payment of ₹{bookingData.amount}
                </p>
              </div>
            </div>

            <button
              onClick={handleBookAnother}
              className="w-full max-w-xs sm:max-w-md bg-white border-2 border-gray-300 text-gray-700 py-3 sm:py-4 rounded-xl font-semibold hover:bg-gray-50 transition-colors text-sm sm:text-base"
            >
              Book Another Meal
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-3 sm:p-4 md:p-6 flex items-center justify-center">
      <div className="w-full max-w-md sm:max-w-lg md:max-w-2xl bg-white rounded-2xl sm:rounded-3xl shadow-lg p-4 sm:p-6 md:p-8 lg:p-12 mx-2 sm:mx-4 relative">
        {showSuccess && (
          <div className="absolute bottom-2 right-2 sm:bottom-4 sm:right-4 bg-green-50 border border-green-200 rounded-lg p-3 sm:p-4 shadow-lg animate-fade-in z-10 max-w-xs sm:max-w-sm">
            <p className="font-semibold text-green-900 text-sm sm:text-base mb-1">Booking Successful</p>
            <p className="text-xs sm:text-sm text-green-700">Payment of ₹{amount} required at counter</p>
          </div>
        )}

        <div className="flex flex-col items-center mb-6 sm:mb-8">
          <div className="w-16 h-16 sm:w-20 sm:h-20 bg-blue-100 rounded-full flex items-center justify-center mb-4 sm:mb-6">
            <UserPlus className="w-8 h-8 sm:w-10 sm:h-10 text-blue-600" />
          </div>
          
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-2 text-center">
            Visitor Meal Booking
          </h1>
          <p className="text-gray-500 text-sm sm:text-base text-center">Book your meal at our canteen</p>
        </div>

        <div className="space-y-4 sm:space-y-6">
          <div>
            <label className="block text-gray-900 font-semibold text-sm sm:text-base mb-2">
              Full Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your name"
              className="w-full px-3 py-2 sm:px-4 sm:py-3 border border-gray-300 rounded-lg sm:rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm sm:text-base"
            />
          </div>

          <div>
            <label className="block text-gray-900 font-semibold text-sm sm:text-base mb-2">
              Phone Number <span className="text-red-500">*</span>
            </label>
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
              placeholder="Enter 10-digit phone number"
              className="w-full px-3 py-2 sm:px-4 sm:py-3 border border-gray-300 rounded-lg sm:rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm sm:text-base"
              maxLength={10}
            />
          </div>

          {/* Meal Type Selection */}
          <div>
            <label className="block text-gray-900 font-semibold text-sm sm:text-base mb-3">
              Select Meal Types (Choose one or more) <span className="text-red-500">*</span>
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
              {['breakfast', 'lunch', 'snacks', 'dinner'].map((type) => (
                <label key={type} className="cursor-pointer">
                  <input
                    type="checkbox"
                    name="mealType"
                    value={type}
                    checked={selectedMealTypes.includes(type)}
                    onChange={() => handleMealTypeToggle(type)}
                    className="peer sr-only"
                  />
                  <div className={`border-2 rounded-lg sm:rounded-xl p-3 sm:p-4 text-center transition-all ${
                    selectedMealTypes.includes(type)
                      ? 'border-blue-500 bg-blue-50 text-blue-700'
                      : 'border-gray-300 hover:border-blue-300 hover:bg-blue-25'
                  }`}>
                    <div className="flex items-center gap-2 justify-center">
                      <div className={`w-4 h-4 sm:w-5 sm:h-5 rounded border-2 flex items-center justify-center ${
                        selectedMealTypes.includes(type)
                          ? 'border-blue-500 bg-blue-500'
                          : 'border-gray-300'
                      }`}>
                        {selectedMealTypes.includes(type) && (
                          <svg className="w-2 h-2 sm:w-3 sm:h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                          </svg>
                        )}
                      </div>
                      <span className="font-semibold text-sm sm:text-base capitalize">
                        {type}
                      </span>
                    </div>
                    <div className="mt-1 text-xs text-gray-600">
                      ₹40 per meal
                    </div>
                  </div>
                </label>
              ))}
            </div>
          </div>

          {/* Food Type Selection - Only show when meal types are selected */}
          {selectedMealTypes.length > 0 && (
            <div>
              <label className="block text-gray-900 font-semibold text-sm sm:text-base mb-3">
                Select Food Type
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                <label className="cursor-pointer">
                  <input
                    type="radio"
                    name="foodType"
                    value="veg"
                    checked={foodType === 'veg'}
                    onChange={(e) => setFoodType(e.target.value as 'veg' | 'non-veg')}
                    className="peer sr-only"
                  />
                  <div className={`p-3 sm:p-4 md:p-6 border-2 rounded-lg sm:rounded-xl text-left transition-all ${
                    foodType === 'veg'
                      ? 'border-green-500 bg-green-50'
                      : 'border-gray-300 hover:border-green-300'
                  }`}>
                    <div className="flex items-center gap-2 sm:gap-3">
                      <div className={`w-4 h-4 sm:w-5 sm:h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${
                        foodType === 'veg' ? 'border-green-500 bg-green-500' : 'border-gray-300'
                      }`}>
                        {foodType === 'veg' && (
                          <svg className="w-2 h-2 sm:w-3 sm:h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                          </svg>
                        )}
                      </div>
                      <div>
                        <div className="font-semibold text-gray-900 text-sm sm:text-base">Vegetarian</div>
                        <div className="text-gray-600 text-xs sm:text-sm">Full combo meal</div>
                      </div>
                    </div>
                  </div>
                </label>

                <label className="cursor-pointer">
                  <input
                    type="radio"
                    name="foodType"
                    value="non-veg"
                    checked={foodType === 'non-veg'}
                    onChange={(e) => setFoodType(e.target.value as 'veg' | 'non-veg')}
                    className="peer sr-only"
                  />
                  <div className={`p-3 sm:p-4 md:p-6 border-2 rounded-lg sm:rounded-xl text-left transition-all ${
                    foodType === 'non-veg'
                      ? 'border-red-500 bg-red-50'
                      : 'border-gray-300 hover:border-red-300'
                  }`}>
                    <div className="flex items-center gap-2 sm:gap-3">
                      <div className={`w-4 h-4 sm:w-5 sm:h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${
                        foodType === 'non-veg' ? 'border-red-500 bg-red-500' : 'border-gray-300'
                      }`}>
                        {foodType === 'non-veg' && (
                          <svg className="w-2 h-2 sm:w-3 sm:h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                          </svg>
                        )}
                      </div>
                      <div>
                        <div className="font-semibold text-gray-900 text-sm sm:text-base">Non-Vegetarian</div>
                        <div className="text-gray-600 text-xs sm:text-sm">Full combo meal</div>
                      </div>
                    </div>
                  </div>
                </label>
              </div>
            </div>
          )}

          {/* Menu Items Preview - Only show when meal types and food type are selected */}
          {selectedMealTypes.length > 0 && menuItemsByType.length > 0 && (
            <div className="border border-gray-200 rounded-lg sm:rounded-xl p-4 sm:p-6">
              <h3 className="text-sm sm:text-base md:text-lg font-semibold text-gray-900 mb-1">
                Your Combo Menu - {foodType === 'veg' ? 'Vegetarian' : 'Non-Vegetarian'}
              </h3>
              <p className="text-[10px] sm:text-xs text-gray-600 mb-4">
                All items are included in your combo meal
              </p>
              
              <div className="space-y-4">
                {menuItemsByType.map((menuSection, sectionIndex) => (
                  <div key={sectionIndex} className="border border-gray-200 rounded-lg p-3 sm:p-4">
                    <h4 className="text-xs sm:text-sm font-semibold text-gray-800 mb-2 capitalize">
                      {menuSection.mealType} Combo Includes:
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {menuSection.items.map((item: string, itemIndex: number) => (
                        <span 
                          key={`${menuSection.mealType}-${itemIndex}`} 
                          className="px-2 sm:px-3 py-1 bg-gray-100 text-gray-700 text-[10px] sm:text-xs rounded-full"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Show message if no items available for selected types */}
          {selectedMealTypes.length > 0 && menuItemsByType.length === 0 && (
            <div className="border border-gray-200 rounded-lg sm:rounded-xl p-4 sm:p-6 text-center">
              <p className="text-gray-500 text-sm">
                No {foodType === 'veg' ? 'vegetarian' : 'non-vegetarian'} menu available for selected meal types today.
              </p>
            </div>
          )}

          {/* Amount Summary */}
          {selectedMealTypes.length > 0 && (
            <div className="bg-gray-50 rounded-lg sm:rounded-xl p-3 sm:p-4 md:p-6">
              <div className="flex justify-between items-center mb-2">
                <span className="text-gray-900 font-semibold text-base sm:text-lg">Amount to Pay:</span>
                <span className="text-gray-900 font-bold text-xl sm:text-2xl md:text-3xl">₹{amount}</span>
              </div>
              <p className="text-gray-500 text-xs sm:text-sm">
                ₹40 per meal × {selectedMealTypes.length} meal{selectedMealTypes.length > 1 ? 's' : ''} = ₹{amount}
              </p>
            </div>
          )}

          <button
            onClick={handleBookMeal}
            disabled={!name.trim() || !phone.trim() || phone.length !== 10 || selectedMealTypes.length === 0}
            className="w-full bg-blue-600 text-white py-3 sm:py-4 rounded-xl font-semibold hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors flex items-center justify-center gap-2 text-sm sm:text-base"
          >
            <CreditCard className="w-4 h-4 sm:w-5 sm:h-5" />
            {selectedMealTypes.length > 0
              ? `Book ${selectedMealTypes.length} Meal${selectedMealTypes.length > 1 ? 's' : ''} - ₹${amount}` 
              : 'Book Meal'
            }
          </button>
        </div>
      </div>
    </div>
  );
};

export default VisitorMealBooking;