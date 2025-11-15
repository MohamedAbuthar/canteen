'use client';
import React, { useState } from 'react';
import { Save, Calendar } from 'lucide-react';

// Types
type MealType = 'breakfast' | 'lunch' | 'snacks' | 'dinner';
type ShiftType = 'morning' | 'afternoon' | 'night';

interface MealTime {
  enabled: boolean;
  time: string;
}

interface MealTimes {
  breakfast: MealTime;
  lunch: MealTime;
  snacks: MealTime;
  dinner: MealTime;
}

interface WeeklyMenu {
  [day: string]: {
    breakfast: { veg: string[]; nonVeg: string[] };
    lunch: { veg: string[]; nonVeg: string[] };
    snacks: { veg: string[]; nonVeg: string[] };
    dinner: { veg: string[]; nonVeg: string[] };
  };
}

interface Shift {
  timing: string;
  allowedMeals: string;
}

interface Shifts {
  morning: Shift;
  afternoon: Shift;
  night: Shift;
}

interface Settings {
  autoCheckout: boolean;
  allowVisitors: boolean;
  qrCodeExpiry: boolean;
}

const CanteenSettings = () => {
  const [activeTab, setActiveTab] = useState('pricing');
  const [showToast, setShowToast] = useState(false);

  // Pricing state
  const [vegPrice, setVegPrice] = useState({ regular: '80', subsidized: '40' });
  const [nonVegPrice, setNonVegPrice] = useState({ regular: '120', subsidized: '60' });

  // Meal Times state
  const [mealTimes, setMealTimes] = useState<MealTimes>({
    breakfast: { enabled: true, time: '08:00-10:00' },
    lunch: { enabled: true, time: '12:00-14:00' },
    snacks: { enabled: true, time: '16:00-17:00' },
    dinner: { enabled: true, time: '20:00-22:00' }
  });

  // Weekly Menu state
  const [weeklyMenu] = useState<WeeklyMenu>({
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
  });

  // System preferences state
  const [settings, setSettings] = useState<Settings>({
    autoCheckout: true,
    allowVisitors: true,
    qrCodeExpiry: false
  });

  // Shifts state
  const [shifts, setShifts] = useState<Shifts>({
    morning: { timing: '06:00 - 14:00', allowedMeals: 'Breakfast, Lunch, Snacks' },
    afternoon: { timing: '14:00 - 22:00', allowedMeals: 'Lunch, Snacks, Dinner' },
    night: { timing: '22:00 - 06:00', allowedMeals: 'Dinner, Snacks' }
  });

  const handleSaveSettings = () => {
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
  };

  const toggleMealTime = (meal: MealType) => {
    setMealTimes(prev => ({
      ...prev,
      [meal]: { ...prev[meal], enabled: !prev[meal].enabled }
    }));
  };

  const updateMealTime = (meal: MealType, time: string) => {
    setMealTimes(prev => ({
      ...prev,
      [meal]: { ...prev[meal], time }
    }));
  };

  const updateShift = (shift: ShiftType, field: 'timing' | 'allowedMeals', value: string) => {
    setShifts(prev => ({
      ...prev,
      [shift]: { ...prev[shift], [field]: value }
    }));
  };

  const tabs = [
    { id: 'pricing', label: 'Pricing' },
    { id: 'meal-times', label: 'Meal Times' },
    { id: 'weekly-menu', label: 'Weekly Menu' },
    { id: 'system', label: 'System' },
    { id: 'shifts', label: 'Shifts' }
  ];

  return (
    <div className="min-h-screen bg-gray-50 p-3 sm:p-4 md:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-4 sm:mb-6 md:mb-8">
          <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900">Settings</h1>
          <p className="text-gray-600 mt-1 text-xs sm:text-sm md:text-base">Configure canteen operations and preferences</p>
        </div>

        {/* Tabs */}
        <div className="mb-4 sm:mb-6">
          <div className="w-full bg-gray-100 rounded-lg sm:rounded-full p-1 overflow-x-auto">
            <div className="flex min-w-max sm:min-w-0">
              {tabs.map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  aria-pressed={activeTab === tab.id}
                  className={`flex-1 text-center px-3 sm:px-4 md:px-6 py-2 sm:py-3 text-xs sm:text-sm md:text-base font-medium rounded-md sm:rounded-full transition-all whitespace-nowrap ${
                    activeTab === tab.id
                      ? 'bg-white text-gray-900 shadow-sm'
                      : 'text-gray-500 hover:text-gray-700'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="bg-white rounded-lg shadow-sm p-3 sm:p-4 md:p-6 lg:p-8">
          {activeTab === 'pricing' && (
            <div>
              {/* Vegetarian Combo Pricing */}
              <div className="border border-gray-200 rounded-lg p-4 sm:p-6 mb-6">
                <div className="mb-6">
                  <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2">Vegetarian Combo Pricing</h2>
                  <p className="text-gray-600 text-sm">Set prices for vegetarian meals</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-gray-900 mb-2">
                      Regular Price (₹)
                    </label>
                    <input
                      type="number"
                      value={vegPrice.regular}
                      onChange={(e) => setVegPrice({ ...vegPrice, regular: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500 text-base"
                      placeholder="80"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-900 mb-2">
                      Subsidized Price (₹)
                    </label>
                    <input
                      type="number"
                      value={vegPrice.subsidized}
                      onChange={(e) => setVegPrice({ ...vegPrice, subsidized: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500 text-base"
                      placeholder="40"
                    />
                  </div>
                </div>
              </div>

              {/* Non-Vegetarian Combo Pricing */}
              <div className="border border-gray-200 rounded-lg p-4 sm:p-6">
                <div className="mb-6">
                  <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2">Non-Vegetarian Combo Pricing</h2>
                  <p className="text-gray-600 text-sm">Set prices for non-vegetarian meals</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-gray-900 mb-2">
                      Regular Price (₹)
                    </label>
                    <input
                      type="number"
                      value={nonVegPrice.regular}
                      onChange={(e) => setNonVegPrice({ ...nonVegPrice, regular: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500 text-base"
                      placeholder="120"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-900 mb-2">
                      Subsidized Price (₹)
                    </label>
                    <input
                      type="number"
                      value={nonVegPrice.subsidized}
                      onChange={(e) => setNonVegPrice({ ...nonVegPrice, subsidized: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500 text-base"
                      placeholder="60"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'meal-times' && (
            <div>
              <div className="mb-4 sm:mb-6 md:mb-8">
                <h2 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900 mb-2">Meal Service Configuration</h2>
                <p className="text-gray-600 text-xs sm:text-sm md:text-base">Enable/disable meal types and set serving times</p>
              </div>

              <div className="space-y-3 sm:space-y-4 md:space-y-6">
                {Object.entries(mealTimes).map(([meal, data]) => (
                  <div key={meal} className="flex flex-col sm:flex-row sm:items-center justify-between py-3 sm:py-4 border-b border-gray-200 gap-2 sm:gap-4">
                    <div className="flex-1 min-w-0">
                      <h3 className="text-sm sm:text-base md:text-lg font-semibold text-gray-900 capitalize mb-1 truncate">{meal}</h3>
                      <input
                        type="text"
                        value={data.time}
                        onChange={(e) => updateMealTime(meal as MealType, e.target.value)}
                        className="w-full sm:w-auto px-3 py-2 border border-gray-300 rounded-md text-xs sm:text-sm focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                        placeholder="HH:MM-HH:MM"
                      />
                    </div>
                    <button
                      onClick={() => toggleMealTime(meal as MealType)}
                      className={`relative inline-flex h-7 sm:h-8 w-12 sm:w-14 items-center rounded-full transition-colors self-start sm:self-auto flex-shrink-0 ${
                        data.enabled ? 'bg-teal-600' : 'bg-gray-300'
                      }`}
                    >
                      <span
                        className={`inline-block h-5 sm:h-6 w-5 sm:w-6 transform rounded-full bg-white transition-transform ${
                          data.enabled ? 'translate-x-5 sm:translate-x-7' : 'translate-x-1'
                        }`}
                      />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'weekly-menu' && (
            <div>
              <div className="mb-4 sm:mb-6 md:mb-8">
                <div className="flex items-center gap-2 mb-2">
                  <Calendar className="w-5 h-5 sm:w-6 sm:h-6 text-teal-600" />
                  <h2 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900">Weekly Menu Schedule</h2>
                </div>
                <p className="text-gray-600 text-xs sm:text-sm md:text-base">Configure weekly food menu for each meal type</p>
              </div>

              <div className="space-y-4 sm:space-y-6 md:space-y-8">
                {Object.entries(weeklyMenu).map(([day, meals]) => (
                  <div key={day} className="border border-gray-200 rounded-lg p-3 sm:p-4 md:p-6">
                    <h3 className="text-base sm:text-lg md:text-xl font-bold text-gray-900 capitalize mb-3 sm:mb-4 md:mb-6">{day}</h3>
                    
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 md:gap-8">
                      {/* Vegetarian Column */}
                      <div className="space-y-3 sm:space-y-4 md:space-y-6">
                        <div>
                          <h4 className="text-xs sm:text-sm md:text-base font-semibold text-green-700 mb-1 sm:mb-2 md:mb-3">Breakfast - Veg</h4>
                          <div className="flex flex-wrap gap-1 sm:gap-2">
                            {meals.breakfast.veg.map((item, idx) => (
                              <span key={idx} className="px-2 sm:px-3 py-1 bg-gray-100 text-gray-700 rounded text-xs sm:text-sm">
                                {item}
                              </span>
                            ))}
                          </div>
                        </div>

                        <div>
                          <h4 className="text-xs sm:text-sm md:text-base font-semibold text-green-700 mb-1 sm:mb-2 md:mb-3">Lunch - Veg</h4>
                          <div className="flex flex-wrap gap-1 sm:gap-2">
                            {meals.lunch.veg.map((item, idx) => (
                              <span key={idx} className="px-2 sm:px-3 py-1 bg-gray-100 text-gray-700 rounded text-xs sm:text-sm">
                                {item}
                              </span>
                            ))}
                          </div>
                        </div>

                        <div>
                          <h4 className="text-xs sm:text-sm md:text-base font-semibold text-green-700 mb-1 sm:mb-2 md:mb-3">Snacks - Veg</h4>
                          <div className="flex flex-wrap gap-1 sm:gap-2">
                            {meals.snacks.veg.map((item, idx) => (
                              <span key={idx} className="px-2 sm:px-3 py-1 bg-gray-100 text-gray-700 rounded text-xs sm:text-sm">
                                {item}
                              </span>
                            ))}
                          </div>
                        </div>

                        <div>
                          <h4 className="text-xs sm:text-sm md:text-base font-semibold text-green-700 mb-1 sm:mb-2 md:mb-3">Dinner - Veg</h4>
                          <div className="flex flex-wrap gap-1 sm:gap-2">
                            {meals.dinner.veg.map((item, idx) => (
                              <span key={idx} className="px-2 sm:px-3 py-1 bg-gray-100 text-gray-700 rounded text-xs sm:text-sm">
                                {item}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* Non-Vegetarian Column */}
                      <div className="space-y-3 sm:space-y-4 md:space-y-6">
                        <div>
                          <h4 className="text-xs sm:text-sm md:text-base font-semibold text-red-700 mb-1 sm:mb-2 md:mb-3">Breakfast - Non-Veg</h4>
                          <div className="flex flex-wrap gap-1 sm:gap-2">
                            {meals.breakfast.nonVeg.map((item, idx) => (
                              <span key={idx} className="px-2 sm:px-3 py-1 bg-gray-100 text-gray-700 rounded text-xs sm:text-sm">
                                {item}
                              </span>
                            ))}
                          </div>
                        </div>

                        <div>
                          <h4 className="text-xs sm:text-sm md:text-base font-semibold text-red-700 mb-1 sm:mb-2 md:mb-3">Lunch - Non-Veg</h4>
                          <div className="flex flex-wrap gap-1 sm:gap-2">
                            {meals.lunch.nonVeg.map((item, idx) => (
                              <span key={idx} className="px-2 sm:px-3 py-1 bg-gray-100 text-gray-700 rounded text-xs sm:text-sm">
                                {item}
                              </span>
                            ))}
                          </div>
                        </div>

                        <div>
                          <h4 className="text-xs sm:text-sm md:text-base font-semibold text-red-700 mb-1 sm:mb-2 md:mb-3">Snacks - Non-Veg</h4>
                          <div className="flex flex-wrap gap-1 sm:gap-2">
                            {meals.snacks.nonVeg.map((item, idx) => (
                              <span key={idx} className="px-2 sm:px-3 py-1 bg-gray-100 text-gray-700 rounded text-xs sm:text-sm">
                                {item}
                              </span>
                            ))}
                          </div>
                        </div>

                        <div>
                          <h4 className="text-xs sm:text-sm md:text-base font-semibold text-red-700 mb-1 sm:mb-2 md:mb-3">Dinner - Non-Veg</h4>
                          <div className="flex flex-wrap gap-1 sm:gap-2">
                            {meals.dinner.nonVeg.map((item, idx) => (
                              <span key={idx} className="px-2 sm:px-3 py-1 bg-gray-100 text-gray-700 rounded text-xs sm:text-sm">
                                {item}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'system' && (
            <div>
              <div className="mb-4 sm:mb-6 md:mb-8">
                <h2 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900 mb-2">System Preferences</h2>
                <p className="text-gray-600 text-xs sm:text-sm md:text-base">Configure general system behavior</p>
              </div>

              <div className="space-y-3 sm:space-y-4 md:space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between py-3 sm:py-4 md:py-6 border border-gray-200 rounded-lg px-3 sm:px-4 md:px-6 gap-2 sm:gap-4">
                  <div className="flex-1 min-w-0">
                    <h3 className="text-sm sm:text-base md:text-lg font-semibold text-gray-900 mb-1">Auto Check-out</h3>
                    <p className="text-xs sm:text-sm text-gray-600">Automatically check out employees after meal collection</p>
                  </div>
                  <button
                    onClick={() => setSettings({ ...settings, autoCheckout: !settings.autoCheckout })}
                    className={`relative inline-flex h-7 sm:h-8 w-12 sm:w-14 items-center rounded-full transition-colors self-start sm:self-auto flex-shrink-0 ${
                      settings.autoCheckout ? 'bg-teal-600' : 'bg-gray-300'
                    }`}
                  >
                    <span
                      className={`inline-block h-5 sm:h-6 w-5 sm:w-6 transform rounded-full bg-white transition-transform ${
                        settings.autoCheckout ? 'translate-x-5 sm:translate-x-7' : 'translate-x-1'
                      }`}
                    />
                  </button>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between py-3 sm:py-4 md:py-6 border border-gray-200 rounded-lg px-3 sm:px-4 md:px-6 gap-2 sm:gap-4">
                  <div className="flex-1 min-w-0">
                    <h3 className="text-sm sm:text-base md:text-lg font-semibold text-gray-900 mb-1">Allow Visitors</h3>
                    <p className="text-xs sm:text-sm text-gray-600">Enable visitor meal bookings</p>
                  </div>
                  <button
                    onClick={() => setSettings({ ...settings, allowVisitors: !settings.allowVisitors })}
                    className={`relative inline-flex h-7 sm:h-8 w-12 sm:w-14 items-center rounded-full transition-colors self-start sm:self-auto flex-shrink-0 ${
                      settings.allowVisitors ? 'bg-teal-600' : 'bg-gray-300'
                    }`}
                  >
                    <span
                      className={`inline-block h-5 sm:h-6 w-5 sm:w-6 transform rounded-full bg-white transition-transform ${
                        settings.allowVisitors ? 'translate-x-5 sm:translate-x-7' : 'translate-x-1'
                      }`}
                    />
                  </button>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between py-3 sm:py-4 md:py-6 border border-gray-200 rounded-lg px-3 sm:px-4 md:px-6 gap-2 sm:gap-4">
                  <div className="flex-1 min-w-0">
                    <h3 className="text-sm sm:text-base md:text-lg font-semibold text-gray-900 mb-1">QR Code Expiry</h3>
                    <p className="text-xs sm:text-sm text-gray-600">Enable daily QR code expiry for enhanced security</p>
                  </div>
                  <button
                    onClick={() => setSettings({ ...settings, qrCodeExpiry: !settings.qrCodeExpiry })}
                    className={`relative inline-flex h-7 sm:h-8 w-12 sm:w-14 items-center rounded-full transition-colors self-start sm:self-auto flex-shrink-0 ${
                      settings.qrCodeExpiry ? 'bg-teal-600' : 'bg-gray-300'
                    }`}
                  >
                    <span
                      className={`inline-block h-5 sm:h-6 w-5 sm:w-6 transform rounded-full bg-white transition-transform ${
                        settings.qrCodeExpiry ? 'translate-x-5 sm:translate-x-7' : 'translate-x-1'
                      }`}
                    />
                  </button>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'shifts' && (
            <div>
              <div className="mb-4 sm:mb-6 md:mb-8">
                <h2 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900 mb-2">Shift Configuration</h2>
                <p className="text-gray-600 text-xs sm:text-sm md:text-base">Define shift timings and meal allowances</p>
              </div>

              <div className="space-y-4 sm:space-y-6 md:space-y-8">
                <div className="border border-gray-200 rounded-lg p-3 sm:p-4 md:p-6">
                  <h3 className="text-base sm:text-lg md:text-xl font-bold text-gray-900 mb-3 sm:mb-4 md:mb-6">Morning Shift</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 md:gap-6">
                    <div>
                      <label className="block text-xs sm:text-sm font-medium text-gray-900 mb-1 sm:mb-2">Timing</label>
                      <input
                        type="text"
                        value={shifts.morning.timing}
                        onChange={(e) => updateShift('morning', 'timing', e.target.value)}
                        className="w-full px-3 sm:px-4 py-2 sm:py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent text-sm sm:text-base"
                      />
                    </div>
                    <div>
                      <label className="block text-xs sm:text-sm font-medium text-gray-900 mb-1 sm:mb-2">Allowed Meals</label>
                      <input
                        type="text"
                        value={shifts.morning.allowedMeals}
                        onChange={(e) => updateShift('morning', 'allowedMeals', e.target.value)}
                        className="w-full px-3 sm:px-4 py-2 sm:py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent text-sm sm:text-base"
                      />
                    </div>
                  </div>
                </div>

                <div className="border border-gray-200 rounded-lg p-3 sm:p-4 md:p-6">
                  <h3 className="text-base sm:text-lg md:text-xl font-bold text-gray-900 mb-3 sm:mb-4 md:mb-6">Afternoon Shift</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 md:gap-6">
                    <div>
                      <label className="block text-xs sm:text-sm font-medium text-gray-900 mb-1 sm:mb-2">Timing</label>
                      <input
                        type="text"
                        value={shifts.afternoon.timing}
                        onChange={(e) => updateShift('afternoon', 'timing', e.target.value)}
                        className="w-full px-3 sm:px-4 py-2 sm:py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent text-sm sm:text-base"
                      />
                    </div>
                    <div>
                      <label className="block text-xs sm:text-sm font-medium text-gray-900 mb-1 sm:mb-2">Allowed Meals</label>
                      <input
                        type="text"
                        value={shifts.afternoon.allowedMeals}
                        onChange={(e) => updateShift('afternoon', 'allowedMeals', e.target.value)}
                        className="w-full px-3 sm:px-4 py-2 sm:py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent text-sm sm:text-base"
                      />
                    </div>
                  </div>
                </div>

                <div className="border border-gray-200 rounded-lg p-3 sm:p-4 md:p-6">
                  <h3 className="text-base sm:text-lg md:text-xl font-bold text-gray-900 mb-3 sm:mb-4 md:mb-6">Night Shift</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 md:gap-6">
                    <div>
                      <label className="block text-xs sm:text-sm font-medium text-gray-900 mb-1 sm:mb-2">Timing</label>
                      <input
                        type="text"
                        value={shifts.night.timing}
                        onChange={(e) => updateShift('night', 'timing', e.target.value)}
                        className="w-full px-3 sm:px-4 py-2 sm:py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent text-sm sm:text-base"
                      />
                    </div>
                    <div>
                      <label className="block text-xs sm:text-sm font-medium text-gray-900 mb-1 sm:mb-2">Allowed Meals</label>
                      <input
                        type="text"
                        value={shifts.night.allowedMeals}
                        onChange={(e) => updateShift('night', 'allowedMeals', e.target.value)}
                        className="w-full px-3 sm:px-4 py-2 sm:py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent text-sm sm:text-base"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Save Button */}
        <div className="flex justify-end mt-4 sm:mt-6">
          <button
            onClick={handleSaveSettings}
            className="flex items-center gap-2 px-4 sm:px-6 py-2 sm:py-3 bg-[#357C99] text-white font-medium rounded-lg hover:bg-[#357C99] transition-colors text-sm sm:text-base w-full sm:w-auto justify-center"
          >
            <Save size={18} />
            Save All Settings
          </button>
        </div>

        {/* Toast Notification */}
        {showToast && (
          <div className="fixed bottom-3 left-3 right-3 sm:bottom-4 sm:left-auto sm:right-4 md:bottom-6 md:right-6 bg-white rounded-lg shadow-lg p-3 sm:p-4 border border-gray-200 animate-in slide-in-from-bottom-5 duration-300 max-w-full sm:max-w-xs md:max-w-sm z-50">
            <h3 className="font-bold text-gray-900 mb-1 text-sm sm:text-base">Settings Saved</h3>
            <p className="text-xs sm:text-sm text-gray-600">All configuration changes have been saved successfully</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default CanteenSettings;