/**
 * Appointment Service
 *
 * Data access layer for appointment operations.
 * Provides methods to fetch, filter, and manipulate appointment data.
 */

import type { Appointment, Doctor, Patient, PopulatedAppointment } from '@/types';
import {
  MOCK_APPOINTMENTS,
  MOCK_DOCTORS,
  MOCK_PATIENTS,
  getDoctorById as getMockDoctorById,
  getPatientById as getMockPatientById,
} from '@/data/mockData';

/**
 * AppointmentService class
 *
 * Abstracts data access from components for better separation of concerns
 */
export class AppointmentService {
  /**
   * Get all appointments for a specific doctor
   */
  getAppointmentsByDoctor(doctorId: string): Appointment[] {
    return MOCK_APPOINTMENTS.filter(apt => apt.doctorId === doctorId);
  }

  /**
   * Get appointments for a specific doctor on a specific date
   * @param doctorId - The doctor's ID
   * @param date - The date to filter by
   * @returns Array of appointments for that doctor on that date
   */
  getAppointmentsByDoctorAndDate(doctorId: string, date: Date): Appointment[] {
    return MOCK_APPOINTMENTS.filter(apt => {
      if (apt.doctorId !== doctorId) return false;
      
      const aptDate = new Date(apt.startTime);
      return this.isSameDay(aptDate, date);
    });
  }

  /**
   * Get appointments for a specific doctor within a date range (for week view)
   * @param doctorId - The doctor's ID
   * @param startDate - Start of the date range
   * @param endDate - End of the date range
   * @returns Array of appointments within the date range
   */
  getAppointmentsByDoctorAndDateRange(
    doctorId: string,
    startDate: Date,
    endDate: Date
  ): Appointment[] {
    return MOCK_APPOINTMENTS.filter(apt => {
      if (apt.doctorId !== doctorId) return false;
      
      const aptDate = new Date(apt.startTime);
      return aptDate >= startDate && aptDate <= endDate;
    });
  }

  /**
   * Get a populated appointment (with patient and doctor objects)
   * Useful for display purposes where you need patient/doctor details
   */
  getPopulatedAppointment(appointment: Appointment): PopulatedAppointment | null {
    const doctor = getMockDoctorById(appointment.doctorId);
    const patient = getMockPatientById(appointment.patientId);

    if (!doctor || !patient) {
      return null;
    }

    return {
      ...appointment,
      doctor,
      patient,
    };
  }

  /**
   * Get all appointments populated with doctor and patient data
   */
  getPopulatedAppointments(appointments: Appointment[]): PopulatedAppointment[] {
    return appointments
      .map(apt => this.getPopulatedAppointment(apt))
      .filter((apt): apt is PopulatedAppointment => apt !== null);
  }

  /**
   * Get all doctors
   */
  getAllDoctors(): Doctor[] {
    return MOCK_DOCTORS;
  }

  /**
   * Get doctor by ID
   */
  getDoctorById(id: string): Doctor | undefined {
    return getMockDoctorById(id);
  }

  /**
   * Get patient by ID
   */
  getPatientById(id: string): Patient | undefined {
    return getMockPatientById(id);
  }

  /**
   * Sort appointments by start time (earliest first)
   */
  sortAppointmentsByTime(appointments: Appointment[]): Appointment[] {
    return [...appointments].sort((a, b) => {
      return new Date(a.startTime).getTime() - new Date(b.startTime).getTime();
    });
  }

  /**
   * Check if two appointments overlap
   */
  appointmentsOverlap(apt1: Appointment, apt2: Appointment): boolean {
    const start1 = new Date(apt1.startTime).getTime();
    const end1 = new Date(apt1.endTime).getTime();
    const start2 = new Date(apt2.startTime).getTime();
    const end2 = new Date(apt2.endTime).getTime();

    return start1 < end2 && start2 < end1;
  }

  /**
   * Get overlapping appointments for a given appointment
   */
  getOverlappingAppointments(
    appointment: Appointment,
    allAppointments: Appointment[]
  ): Appointment[] {
    return allAppointments.filter(apt => {
      if (apt.id === appointment.id) return false;
      return this.appointmentsOverlap(appointment, apt);
    });
  }

  /**
   * Get appointments by type
   */
  getAppointmentsByType(
    appointments: Appointment[],
    type: Appointment['type']
  ): Appointment[] {
    return appointments.filter(apt => apt.type === type);
  }

  /**
   * Get appointments by status
   */
  getAppointmentsByStatus(
    appointments: Appointment[],
    status: Appointment['status']
  ): Appointment[] {
    return appointments.filter(apt => apt.status === status);
  }

  /**
   * Helper: Check if two dates are on the same day
   */
  private isSameDay(date1: Date, date2: Date): boolean {
    return (
      date1.getFullYear() === date2.getFullYear() &&
      date1.getMonth() === date2.getMonth() &&
      date1.getDate() === date2.getDate()
    );
  }

  /**
   * Get appointment duration in minutes
   */
  getAppointmentDuration(appointment: Appointment): number {
    const start = new Date(appointment.startTime).getTime();
    const end = new Date(appointment.endTime).getTime();
    return (end - start) / (1000 * 60);
  }

  /**
   * Check if appointment is within doctor's working hours
   */
  isWithinWorkingHours(appointment: Appointment, doctor: Doctor): boolean {
    const aptStart = new Date(appointment.startTime);
    const aptEnd = new Date(appointment.endTime);
    
    // Get day of week (0 = Sunday, 1 = Monday, etc.)
    const dayOfWeek = aptStart.getDay();
    const dayNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const dayName = dayNames[dayOfWeek] as keyof typeof doctor.workingHours;
    
    const workingHours = doctor.workingHours[dayName];
    if (!workingHours) {
      return false; // Doctor doesn't work on this day
    }
    
    const startParts = workingHours.start.split(':');
    const endParts = workingHours.end.split(':');
    
    const startHour = parseInt(startParts[0], 10);
    const startMin = parseInt(startParts[1], 10);
    const endHour = parseInt(endParts[0], 10);
    const endMin = parseInt(endParts[1], 10);
    
    const workStart = new Date(aptStart);
    workStart.setHours(startHour, startMin, 0, 0);
    
    const workEnd = new Date(aptEnd);
    workEnd.setHours(endHour, endMin, 0, 0);
    
    return aptStart >= workStart && aptEnd <= workEnd;
  }
}

/**
 * Singleton instance
 * Export a single instance for consistent data access across the app
 */
export const appointmentService = new AppointmentService();