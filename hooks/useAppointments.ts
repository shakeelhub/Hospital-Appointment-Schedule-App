/**
 * Custom hooks for appointment scheduling
 * 
 * Headless logic layer that separates business logic from UI components
 */

import { useState, useEffect, useMemo } from 'react';
import type { Appointment, PopulatedAppointment, Doctor } from '@/types';
import { appointmentService } from '@/services/appointmentService';
import { startOfWeek, endOfWeek, addDays } from 'date-fns';

export interface TimeSlot {
  hour: number;
  minute: number;
  displayTime: string;
  startTime: Date;
}

/**
 * Hook for managing appointments in Day View
 */
export function useDayAppointments(doctorId: string, date: Date) {
  const [appointments, setAppointments] = useState<PopulatedAppointment[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setLoading(true);
    setError(null);

    try {
      const rawAppointments = appointmentService.getAppointmentsByDoctorAndDate(
        doctorId,
        date
      );
      const populated = appointmentService.getPopulatedAppointments(rawAppointments);
      
      setAppointments(populated);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load appointments');
    } finally {
      setLoading(false);
    }
  }, [doctorId, date]);

  const timeSlots = useMemo(() => generateTimeSlots(date), [date]);

  return {
    appointments,
    timeSlots,
    loading,
    error,
  };
}

/**
 * Hook for managing appointments in Week View
 */
export function useWeekAppointments(doctorId: string, weekStartDate: Date) {
  const [appointments, setAppointments] = useState<PopulatedAppointment[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const weekStart = useMemo(() => startOfWeek(weekStartDate, { weekStartsOn: 1 }), [weekStartDate]);
  const weekEnd = useMemo(() => endOfWeek(weekStartDate, { weekStartsOn: 1 }), [weekStartDate]);

  useEffect(() => {
    setLoading(true);
    setError(null);

    try {
      const rawAppointments = appointmentService.getAppointmentsByDoctorAndDateRange(
        doctorId,
        weekStart,
        weekEnd
      );
      const populated = appointmentService.getPopulatedAppointments(rawAppointments);
      
      setAppointments(populated);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load appointments');
    } finally {
      setLoading(false);
    }
  }, [doctorId, weekStart, weekEnd]);

  const weekDays = useMemo(() => generateWeekDays(weekStart), [weekStart]);
  const timeSlots = useMemo(() => generateTimeSlots(weekStart), [weekStart]);

  return {
    appointments,
    weekDays,
    timeSlots,
    loading,
    error,
  };
}

/**
 * Hook for managing doctor selection
 */
export function useDoctors() {
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [selectedDoctorId, setSelectedDoctorId] = useState<string>('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    try {
      const allDoctors = appointmentService.getAllDoctors();
      setDoctors(allDoctors);
      
      // Auto-select first doctor
      if (allDoctors.length > 0 && !selectedDoctorId) {
        setSelectedDoctorId(allDoctors[0].id);
      }
    } catch (err) {
      console.error('Failed to load doctors:', err);
    } finally {
      setLoading(false);
    }
  }, [selectedDoctorId]);

  const selectedDoctor = useMemo(
    () => doctors.find(d => d.id === selectedDoctorId),
    [doctors, selectedDoctorId]
  );

  return {
    doctors,
    selectedDoctorId,
    selectedDoctor,
    setSelectedDoctorId,
    loading,
  };
}

/**
 * Hook for checking appointment overlaps
 */
export function useAppointmentOverlaps(
  appointment: PopulatedAppointment,
  allAppointments: PopulatedAppointment[]
) {
  return useMemo(() => {
    return appointmentService.getOverlappingAppointments(appointment, allAppointments);
  }, [appointment, allAppointments]);
}

/**
 * Generate time slots from 8 AM to 6 PM (30-minute intervals)
 */
export function generateTimeSlots(date: Date): TimeSlot[] {
  const slots: TimeSlot[] = [];
  
  // 8 AM to 6 PM = 10 hours = 20 slots (30 min each)
  for (let i = 0; i < 20; i++) {
    const hour = Math.floor(i / 2) + 8;
    const minute = (i % 2) * 30;
    
    const slotDate = new Date(date);
    slotDate.setHours(hour, minute, 0, 0);
    
    slots.push({
      hour,
      minute,
      displayTime: formatTimeSlot(hour, minute),
      startTime: slotDate,
    });
  }
  
  return slots;
}

/**
 * Generate array of 7 days starting from Monday
 */
export function generateWeekDays(startDate: Date): Date[] {
  const days: Date[] = [];
  const weekStart = startOfWeek(startDate, { weekStartsOn: 1 }); // Monday
  
  for (let i = 0; i < 7; i++) {
    days.push(addDays(weekStart, i));
  }
  
  return days;
}

/**
 * Format time slot display (e.g., "8:00 AM", "2:30 PM")
 */
function formatTimeSlot(hour: number, minute: number): string {
  const period = hour >= 12 ? 'PM' : 'AM';
  const displayHour = hour > 12 ? hour - 12 : hour === 0 ? 12 : hour;
  const displayMinute = minute.toString().padStart(2, '0');
  
  return `${displayHour}:${displayMinute} ${period}`;
}

/**
 * Check if appointment falls within a specific time slot
 */
export function isAppointmentInSlot(
  appointment: PopulatedAppointment,
  slotStart: Date,
  slotDuration: number = 30 // minutes
): boolean {
  const aptStart = new Date(appointment.startTime);
  const aptEnd = new Date(appointment.endTime);
  const slotEnd = new Date(slotStart.getTime() + slotDuration * 60 * 1000);
  
  // Appointment starts within this slot or spans across it
  return (
    (aptStart >= slotStart && aptStart < slotEnd) ||
    (aptStart <= slotStart && aptEnd > slotStart)
  );
}

/**
 * Get appointments that start or span across a specific time slot
 */
export function getAppointmentsForSlot(
  appointments: PopulatedAppointment[],
  slotStart: Date,
  slotDuration: number = 30
): PopulatedAppointment[] {
  return appointments.filter(apt => isAppointmentInSlot(apt, slotStart, slotDuration));
}

/**
 * Calculate how many slots an appointment spans
 */
export function calculateAppointmentSlotSpan(appointment: PopulatedAppointment): number {
  const duration = appointmentService.getAppointmentDuration(appointment);
  return Math.ceil(duration / 30);
}

/**
 * Get color class for appointment type
 */
export function getAppointmentColor(type: Appointment['type']): string {
  const colors: Partial<Record<string, string>> = {
    checkup: 'bg-blue-500',
    Checkup: 'bg-blue-500',
    consultation: 'bg-green-500',
    Consultation: 'bg-green-500',
    'follow-up': 'bg-orange-500',
    'Follow-up': 'bg-orange-500',
    procedure: 'bg-purple-500',
    Procedure: 'bg-purple-500',
  };
  
  return colors[type] || 'bg-gray-500';
}

/**
 * Get status badge color
 */
export function getStatusColor(status: Appointment['status']): string {
  const colors: Partial<Record<string, string>> = {
    scheduled: 'bg-blue-100 text-blue-800',
    confirmed: 'bg-green-100 text-green-800',
    'in-progress': 'bg-yellow-100 text-yellow-800',
    completed: 'bg-gray-100 text-gray-800',
    cancelled: 'bg-red-100 text-red-800',
    'no-show': 'bg-orange-100 text-orange-800',
  };
  
  return colors[status] || 'bg-gray-100 text-gray-800';
}

