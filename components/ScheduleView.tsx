/**
 * ScheduleView Component
 * 
 * Main composition component that brings together:
 * - Doctor selector
 * - View toggle (Day/Week)
 * - Date navigation
 * - Day/Week calendar views
 */

'use client';

import React, { useState } from 'react';
import { DayView } from './DayView';
import { WeekView } from './WeekView';
import { DoctorSelector } from './DoctorSelector';
import { useDoctors } from '@/hooks/useAppointments';
import { format, addDays, subDays, addWeeks, subWeeks } from 'date-fns';
import { Home } from 'lucide-react';
import Link from 'next/link';
import { motion, Variants } from 'framer-motion';

type ViewMode = 'day' | 'week';

// Animation variants with proper TypeScript types
const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15
    }
  }
};

const slideInLeft: Variants = {
  hidden: { opacity: 0, x: -30 },
  visible: { 
    opacity: 1, 
    x: 0,
    transition: {
      type: "spring",
      stiffness: 100,
      duration: 0.6
    }
  }
};

const slideInRight: Variants = {
  hidden: { opacity: 0, x: 30 },
  visible: { 
    opacity: 1, 
    x: 0,
    transition: {
      type: "spring",
      stiffness: 100,
      duration: 0.6
    }
  }
};

const slideInUp: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: {
      type: "spring",
      stiffness: 100,
      duration: 0.6
    }
  }
};

export function ScheduleView() {
  const { doctors, selectedDoctorId, selectedDoctor, setSelectedDoctorId, loading } = useDoctors();
  const [viewMode, setViewMode] = useState<ViewMode>('day');
  const [selectedDate, setSelectedDate] = useState(new Date());

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-xl text-gray-600">Loading...</div>
      </div>
    );
  }

  const navigatePrevious = () => {
    if (viewMode === 'day') {
      setSelectedDate(subDays(selectedDate, 1));
    } else {
      setSelectedDate(subWeeks(selectedDate, 1));
    }
  };

  const navigateNext = () => {
    if (viewMode === 'day') {
      setSelectedDate(addDays(selectedDate, 1));
    } else {
      setSelectedDate(addWeeks(selectedDate, 1));
    }
  };

  const goToToday = () => {
    setSelectedDate(new Date());
  };

  return (
    <div 
      className="min-h-screen bg-gray-100 p-4 md:p-8 overflow-hidden"
      style={{
        // Hide vertical scrollbar but keep scrolling
        scrollbarWidth: 'none', // Firefox
        msOverflowStyle: 'none', // IE and Edge
      }}
    >
      {/* Hide scrollbar for Webkit browsers (Chrome, Safari) */}
      <style jsx>{`
        div::-webkit-scrollbar {
          display: none;
        }
      `}</style>

      <motion.div 
        className="max-w-7xl mx-auto space-y-6"
        initial="hidden"
        animate="visible"
        variants={containerVariants}
      >
        {/* Header - Slides from left */}
       {/* Header - Slides from left */}
<motion.div 
  className="bg-white rounded-2xl shadow-lg p-4 md:p-6"
  variants={slideInLeft}
>
  <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
    {/* Logo and Text Container */}
    <div className="flex items-center gap-4">
      {/* Logo - Hidden on mobile, visible on sm and above */}
      <motion.div 
        className="hidden sm:flex items-center justify-center w-12 h-12 bg-blue-500 rounded-xl"
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.1, duration: 0.5 }}
      >
        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21l-7-5-7 5V5a2 2 0 012-2h10a2 2 0 012 2v16z" />
        </svg>
      </motion.div>
      
      <div className="text-center sm:text-left">
        <motion.h1 
          className="text-xl md:text-3xl font-bold text-gray-900"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1, duration: 0.5 }}
        >
          Hospital Appointment Scheduler
        </motion.h1>
        <motion.p 
          className="text-sm md:text-base text-gray-600 mt-1 md:mt-2"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
        >
          View and manage doctor appointments
        </motion.p>
      </div>
    </div>

    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.3, duration: 0.5 }}
      className="w-full sm:w-auto"
    >
      <Link href="/" className="block">
        <motion.button 
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 md:px-5 md:py-2.5 rounded-lg font-medium transition-all duration-300 hover:shadow-md text-sm md:text-base"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <Home className="w-3 h-3 md:w-4 md:h-4" />
          Home
        </motion.button>
      </Link>
    </motion.div>
  </div>
</motion.div>

        {/* Doctor Selector - Slides from right */}
        <motion.div variants={slideInRight}>
          <DoctorSelector
            doctors={doctors}
            selectedDoctorId={selectedDoctorId}
            onDoctorChange={setSelectedDoctorId}
            selectedDoctor={selectedDoctor}
          />
        </motion.div>

        {/* Controls - Slides from left */}
        <motion.div 
          className="bg-white rounded-lg shadow p-4"
          variants={slideInLeft}
        >
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            {/* View Toggle */}
            <div className="flex gap-2 w-full sm:w-auto justify-center">
              <motion.button
                onClick={() => setViewMode('day')}
                className={`px-3 py-1.5 md:px-4 md:py-2 rounded-lg font-medium transition-colors text-sm md:text-base ${
                  viewMode === 'day'
                    ? 'bg-blue-500 text-white'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Day View
              </motion.button>
              <motion.button
                onClick={() => setViewMode('week')}
                className={`px-3 py-1.5 md:px-4 md:py-2 rounded-lg font-medium transition-colors text-sm md:text-base ${
                  viewMode === 'week'
                    ? 'bg-blue-500 text-white'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Week View
              </motion.button>
            </div>

            {/* Date Navigation */}
            <div className="flex items-center gap-2 w-full sm:w-auto justify-center">
              <motion.button
                onClick={navigatePrevious}
                className="px-3 py-1.5 md:px-4 md:py-2 bg-gray-200 hover:bg-gray-300 rounded-lg font-medium transition-colors text-sm md:text-base"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                ← Previous
              </motion.button>
              
              <motion.button
                onClick={goToToday}
                className="px-3 py-1.5 md:px-4 md:py-2 bg-blue-100 hover:bg-blue-200 text-blue-700 rounded-lg font-medium transition-colors text-sm md:text-base"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Today
              </motion.button>
              
              <motion.button
                onClick={navigateNext}
                className="px-3 py-1.5 md:px-4 md:py-2 bg-gray-200 hover:bg-gray-300 rounded-lg font-medium transition-colors text-sm md:text-base"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Next →
              </motion.button>
            </div>

            {/* Date Picker */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 300 }}
              className="w-full sm:w-auto flex justify-center"
            >
              <input
                type="date"
                value={format(selectedDate, 'yyyy-MM-dd')}
                onChange={(e) => setSelectedDate(new Date(e.target.value))}
                className="px-3 py-1.5 md:px-4 md:py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none text-sm md:text-base w-full sm:w-auto"
              />
            </motion.div>
          </div>
        </motion.div>

        {/* Calendar View - Slides from right */}
        {selectedDoctorId && (
          <motion.div variants={slideInRight} className="overflow-hidden">
            {viewMode === 'day' ? (
              <DayView doctorId={selectedDoctorId} date={selectedDate} />
            ) : (
              <WeekView doctorId={selectedDoctorId} weekStartDate={selectedDate} />
            )}
          </motion.div>
        )}

        {/* Legend - Slides from bottom */}
        <motion.div 
          className="bg-white rounded-lg shadow p-4"
          variants={slideInUp}
        >
          <motion.h3 
            className="text-sm font-semibold text-gray-700 mb-3 text-center"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
          >
            Appointment Types
          </motion.h3>
          <div className="flex flex-wrap gap-4 text-sm justify-center">
            {[
              { color: 'bg-blue-500', label: 'Checkup' },
              { color: 'bg-green-500', label: 'Consultation' },
              { color: 'bg-orange-500', label: 'Follow-up' },
              { color: 'bg-purple-500', label: 'Procedure' }
            ].map((item, index) => (
              <motion.div 
                key={item.label}
                className="flex items-center gap-2"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + index * 0.1, duration: 0.5 }}
                whileHover={{ scale: 1.05 }}
              >
                <div className={`w-3 h-3 md:w-4 md:h-4 ${item.color} rounded`}></div>
                <span className="text-xs md:text-sm">{item.label}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}