'use client';

import Link from 'next/link';
import { Calendar, Heart, Users, ArrowRight, Stethoscope, X } from 'lucide-react';
import { motion, Variants } from 'framer-motion';
import { useState, useCallback } from 'react';

// =============================================================================
// TYPES AND INTERFACES
// =============================================================================

/**
 * Doctor data structure
 */
interface Doctor {
  id: number;
  name: string;
  designation: string;
  initial: string;
  gradient: string;
  description: string[];
}

// =============================================================================
// ANIMATION VARIANTS
// =============================================================================

/**
 * Animation variants for consistent animations across components
 */
const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      duration: 0.6
    }
  }
};

const leftContentVariants: Variants = {
  hidden: { opacity: 0, x: -50 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      type: "spring",
      stiffness: 100,
      duration: 0.8
    }
  }
};

const rightContentVariants: Variants = {
  hidden: { opacity: 0, x: 50 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      type: "spring", 
      stiffness: 100,
      duration: 0.8
    }
  }
};

const bottomContentVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      type: "spring",
      stiffness: 100,
      duration: 0.8
    }
  }
};

const modalVariants: Variants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: { 
    opacity: 1, 
    scale: 1,
    transition: {
      type: "spring",
      stiffness: 300,
      duration: 0.5
    }
  }
};

// =============================================================================
// CONSTANTS AND DATA
// =============================================================================

/**
 * Doctor data - separated from component for better maintainability
 */
const DOCTORS_DATA: Doctor[] = [
  {
    id: 1,
    name: "Dr. Sarah Chen",
    designation: "Cardiology Specialist",
    initial: "C",
    gradient: "from-red-500 to-pink-500",
    description: [
      "Board-certified cardiologist with over 12 years of experience",
      "Specializes in interventional cardiology and heart disease prevention",
      "Former Chief of Cardiology at Metropolitan Hospital",
      "Published 30+ research papers in international medical journals",
      "Expert in angioplasty, stent placement, and cardiac catheterization",
      "Fluent in English, Mandarin, and Spanish",
      "Available for consultations Monday through Friday",
      "Accepts most major insurance providers"
    ]
  },
  {
    id: 2,
    name: "Dr. Michael Rodriguez",
    designation: "Pediatrics Specialist", 
    initial: "R",
    gradient: "from-blue-500 to-purple-500",
    description: [
      "Pediatrician with 15 years of experience in child healthcare",
      "Specializes in newborn care, vaccinations, and developmental screenings",
      "Certified by American Board of Pediatrics",
      "Expert in childhood asthma, allergies, and infectious diseases",
      "Former Director of Pediatric Services at Children's Medical Center",
      "Fluent in English and Spanish",
      "Available for emergency consultations 24/7",
      "Child-friendly approach with play therapy integration"
    ]
  },
  {
    id: 3,
    name: "Dr. Emily Johnson",
    designation: "General Practice Physician",
    initial: "J",
    gradient: "from-green-500 to-emerald-500",
    description: [
      "Family medicine specialist with 10 years of comprehensive experience",
      "Provides holistic care for patients of all ages",
      "Expert in preventive medicine and chronic disease management",
      "Special interest in diabetes management and weight loss programs",
      "Certified in Advanced Cardiac Life Support (ACLS)",
      "Fluent in English and French",
      "Available for same-day appointments and telemedicine consultations",
      "Focuses on building long-term patient-doctor relationships"
    ]
  }
];

/**
 * Stats data for reusable stats component
 */
const STATS_DATA = [
  { icon: Users, value: "50+", label: "Expert Doctors", color: "bg-blue-500" },
  { icon: Heart, value: "10k+", label: "Happy Patients", color: "bg-pink-500" },
  { icon: Calendar, value: "24/7", label: "Available", color: "bg-green-500" }
];

// =============================================================================
// COMPONENTS
// =============================================================================

/**
 * Doctor Card Component - Reusable card for displaying doctor information
 */
interface DoctorCardProps {
  doctor: Doctor;
  index: number;
  onCardClick: (doctor: Doctor) => void;
  className?: string;
}

const DoctorCard = ({ doctor, index, onCardClick, className = "" }: DoctorCardProps) => (
  <motion.div 
    className={`group bg-white rounded-2xl lg:rounded-3xl p-4 lg:p-6 shadow-xl hover:shadow-2xl transition-all duration-300 cursor-pointer border border-gray-100 hover:border-blue-200 ${className}`}
    initial={{ opacity: 0, x: 30 }}
    animate={{ opacity: 1, x: 0 }}
    transition={{ delay: 0.3 + index * 0.1, duration: 0.6 }}
    whileHover={{ scale: 1.05, y: -5 }}
    onClick={() => onCardClick(doctor)}
    role="button"
    tabIndex={0}
    onKeyDown={(e) => e.key === 'Enter' && onCardClick(doctor)}
  >
    <div className="flex flex-col items-center text-center space-y-3 lg:space-y-4">
      {/* Doctor Avatar */}
      <div 
        className={`w-16 h-16 lg:w-20 lg:h-20 rounded-2xl bg-gradient-to-br ${doctor.gradient} flex items-center justify-center text-white font-semibold text-xl lg:text-2xl shadow-lg`}
        aria-label={`${doctor.name} avatar`}
      >
        {doctor.initial}
      </div>
      
      {/* Doctor Info */}
      <div className="space-y-2">
        <h4 className="font-semibold text-gray-900 text-base lg:text-lg group-hover:text-blue-600 transition-colors">
          {doctor.name}
        </h4>
        <p className="text-gray-500 text-xs lg:text-sm font-medium bg-gray-50 px-2 lg:px-3 py-1 rounded-full">
          {doctor.designation.split(' ')[0]}
        </p>
      </div>
      
      {/* CTA Arrow */}
      <ArrowRight 
        className="w-4 h-4 lg:w-5 lg:h-5 text-gray-400 group-hover:text-blue-600 group-hover:translate-x-1 transition-all" 
        aria-hidden="true"
      />
    </div>
  </motion.div>
);

/**
 * Stats Item Component - Reusable component for statistics
 */
interface StatsItemProps {
  icon: React.ElementType;
  value: string;
  label: string;
  color: string;
  index: number;
}

const StatsItem = ({ icon: Icon, value, label, color, index }: StatsItemProps) => (
  <motion.div 
    className="flex flex-col items-center text-center space-y-2 min-w-[80px] lg:min-w-[100px]"
    whileHover={{ scale: 1.05 }}
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: 0.4 + index * 0.1, type: "spring", stiffness: 300 }}
  >
    <div className={`w-10 h-10 lg:w-14 lg:h-14 rounded-xl lg:rounded-2xl ${color} flex items-center justify-center shadow-lg`}>
      <Icon className="w-4 h-4 lg:w-6 lg:h-6 text-white" aria-hidden="true" />
    </div>
    <span className="text-lg lg:text-2xl font-bold text-gray-900">{value}</span>
    <p className="text-xs lg:text-sm font-medium text-gray-600">{label}</p>
  </motion.div>
);

/**
 * Doctor Modal Component - Reusable modal for doctor details
 */
interface DoctorModalProps {
  doctor: Doctor;
  isOpen: boolean;
  onClose: () => void;
}

const DoctorModal = ({ doctor, isOpen, onClose }: DoctorModalProps) => {
  if (!isOpen) return null;

  return (
    <motion.div 
      className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="doctor-modal-title"
    >
      <motion.div 
        className="bg-white rounded-2xl lg:rounded-3xl max-w-md w-full max-h-[90vh] overflow-y-auto"
        variants={modalVariants}
        initial="hidden"
        animate="visible"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex justify-between items-center p-6 border-b border-gray-200">
          <h2 id="doctor-modal-title" className="text-2xl font-bold text-gray-900">
            {doctor.name}
          </h2>
          <button 
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500"
            aria-label="Close modal"
          >
            <X className="w-6 h-6 text-gray-500" aria-hidden="true" />
          </button>
        </div>

        {/* Modal Content */}
        <div className="p-6">
          {/* Doctor Avatar */}
          <div className="flex flex-col items-center mb-6">
            <div 
              className={`w-24 h-24 rounded-2xl bg-gradient-to-br ${doctor.gradient} flex items-center justify-center text-white font-semibold text-3xl shadow-lg mb-4`}
              aria-hidden="true"
            >
              {doctor.initial}
            </div>
            <p className="text-lg font-semibold text-gray-700 text-center">
              {doctor.designation}
            </p>
          </div>

          {/* Doctor Description */}
          <div className="space-y-3">
            <h3 className="text-lg font-semibold text-gray-900 mb-3">
              About Dr. {doctor.name.split(' ')[2]}
            </h3>
            <ul className="space-y-2">
              {doctor.description.map((line, index) => (
                <li key={index} className="flex items-start">
                  <span className="text-blue-500 mr-2" aria-hidden="true">•</span>
                  <span className="text-gray-600 text-sm leading-relaxed">{line}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* CTA Button */}
          <div className="mt-6 pt-6 border-t border-gray-200">
            <Link href="/schedule" className="block">
              <motion.button 
                className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 rounded-xl font-semibold text-base transition-all duration-300 shadow-lg hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                Book Appointment
              </motion.button>
            </Link>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

// =============================================================================
// MAIN COMPONENT
// =============================================================================

export default function HomePage() {
  // State management
  const [selectedDoctor, setSelectedDoctor] = useState<Doctor | null>(null);

  // Memoized event handlers for better performance
  const openModal = useCallback((doctor: Doctor) => {
    setSelectedDoctor(doctor);
  }, []);

  const closeModal = useCallback(() => {
    setSelectedDoctor(null);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 flex items-center justify-center p-4">
      <div className="max-w-7xl w-full px-4 lg:px-8 py-8 lg:py-0">
        <motion.div 
          className="flex flex-col lg:grid lg:grid-cols-2 gap-8 lg:gap-16 items-center justify-center"
          initial="hidden"
          animate="visible"
          variants={containerVariants}
        >
          
          {/* Left Content Section */}
          <motion.div 
            className="space-y-6 lg:space-y-8 flex flex-col items-center lg:items-start text-center lg:text-left w-full"
            variants={leftContentVariants}
          >
            {/* Badge */}
            <motion.div 
              className="inline-flex items-center gap-2 px-4 lg:px-6 py-2 lg:py-3 bg-blue-500 text-white rounded-full text-sm font-semibold shadow-md"
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 300 }}
              role="status"
              aria-label="Healthcare Made Simple"
            >
              <Stethoscope className="w-4 h-4" aria-hidden="true" />
              Healthcare Made Simple
            </motion.div>
            
            {/* Heading Section */}
            <div className="space-y-4 lg:space-y-6">
              <motion.h1 
                className="text-3xl lg:text-5xl xl:text-6xl font-bold text-gray-900 leading-tight"
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2, duration: 0.6 }}
              >
                Hospital Appointment
                <br />
                <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  Scheduler
                </span>
              </motion.h1>
              <motion.p 
                className="text-lg lg:text-xl text-gray-600 leading-relaxed max-w-lg font-normal mx-auto lg:mx-0"
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3, duration: 0.6 }}
              >
                View and manage doctor schedules for our hospital. Book appointments with ease and get the care you deserve.
              </motion.p>
            </div>

            {/* CTA Button */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="w-full lg:w-auto"
            >
              <Link href="/schedule" className="flex justify-center lg:justify-start">
                <motion.button 
                  className="group inline-flex items-center gap-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 lg:px-10 py-4 lg:py-5 rounded-2xl font-semibold text-base transition-all duration-300 shadow-xl hover:shadow-2xl hover:scale-105 active:scale-95 border-none outline-none focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 mt-4"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Go to Schedule
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform duration-300" aria-hidden="true" />
                </motion.button>
              </Link>
            </motion.div>

            {/* Stats Row */}
            <motion.div 
              className="flex flex-row gap-3 lg:gap-8 pt-6 items-center justify-center w-full"
              variants={bottomContentVariants}
            >
              {STATS_DATA.map((stat, index) => (
                <StatsItem key={stat.label} {...stat} index={index} />
              ))}
            </motion.div>
          </motion.div>

          {/* Right Content - Doctor Cards */}
          <motion.div 
            className="space-y-6 lg:space-y-8 mt-8 lg:mt-0 w-full"
            variants={rightContentVariants}
          >
            {/* Section Header */}
            <motion.div 
              className="flex items-center gap-4 mb-6 lg:mb-8 justify-center lg:justify-start"
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
            >
              <div className="h-1 w-12 lg:w-16 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full" aria-hidden="true" />
              <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wider">
                Available Doctors
              </h3>
            </motion.div>
            
            {/* Doctor Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 lg:gap-6 max-w-xl mx-auto">
              {/* First two cards */}
              {DOCTORS_DATA.slice(0, 2).map((doctor, index) => (
                <DoctorCard 
                  key={doctor.id}
                  doctor={doctor}
                  index={index}
                  onCardClick={openModal}
                />
              ))}

              {/* Third card - centered below with same size */}
              <div className="col-span-1 sm:col-span-2 flex justify-center">
                <DoctorCard 
                  doctor={DOCTORS_DATA[2]}
                  index={2}
                  onCardClick={openModal}
                  className="w-full sm:max-w-[280px]"
                />
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Doctor Modal */}
      <DoctorModal 
        doctor={selectedDoctor!}
        isOpen={!!selectedDoctor}
        onClose={closeModal}
      />
    </div>
  );
}