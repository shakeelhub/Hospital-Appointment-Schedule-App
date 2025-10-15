/**
 * WeekView Component
 * 
 * Premium week calendar view with enhanced visuals and modern design
 */

import React from 'react';
import type { PopulatedAppointment } from '@/types';
import { 
  useWeekAppointments, 
  getAppointmentColor, 
  calculateAppointmentSlotSpan,
  isAppointmentInSlot
} from '@/hooks/useAppointments';
import { format, isSameDay, isToday } from 'date-fns';
import { Calendar, Clock, Users, ChevronLeft, ChevronRight, MoreHorizontal } from 'lucide-react';

interface WeekViewProps {
  doctorId: string;
  weekStartDate: Date;
  onWeekChange?: (newDate: Date) => void;
}

export function WeekView({ doctorId, weekStartDate, onWeekChange }: WeekViewProps) {
  const { appointments, weekDays, timeSlots, loading, error } = useWeekAppointments(
    doctorId, 
    weekStartDate
  );

  const navigateWeek = (direction: 'prev' | 'next') => {
    if (!onWeekChange) return;
    
    const newDate = new Date(weekStartDate);
    newDate.setDate(newDate.getDate() + (direction === 'next' ? 7 : -7));
    onWeekChange(newDate);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96 bg-gradient-to-br from-gray-50 to-blue-50/30 rounded-3xl">
        <div className="text-center">
          <div className="w-16 h-16 rounded-2xl bg-blue-100 flex items-center justify-center mx-auto mb-4">
            <Calendar className="w-8 h-8 text-blue-500 animate-pulse" />
          </div>
          <h3 className="text-lg font-semibold text-gray-700 mb-2">Loading Week Schedule</h3>
          <p className="text-gray-500 text-sm">Organizing appointments...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center h-96 bg-gradient-to-br from-red-50 to-pink-50/30 rounded-3xl border-2 border-red-100">
        <div className="text-center">
          <div className="w-16 h-16 rounded-2xl bg-red-100 flex items-center justify-center mx-auto mb-4">
            <Calendar className="w-8 h-8 text-red-500" />
          </div>
          <h3 className="text-lg font-semibold text-gray-700 mb-2">Schedule Unavailable</h3>
          <p className="text-red-600 text-sm max-w-xs">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-3xl shadow-xl border border-gray-100/80 overflow-hidden">
      {/* Enhanced Header */}
      <div className="bg-gradient-to-r from-blue-50 to-purple-50 border-b border-gray-200/50 p-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center">
              <Calendar className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-900">
                Week Overview
              </h2>
              <p className="text-gray-600 font-medium">
                {format(weekDays[0], 'MMM d')} - {format(weekDays[6], 'MMM d, yyyy')}
              </p>
            </div>
          </div>

          {/* Navigation & Stats */}
          <div className="flex items-center gap-6">
            {/* Week Navigation */}
            {onWeekChange && (
              <div className="flex items-center gap-2 bg-white/80 backdrop-blur-sm rounded-xl p-1 border border-gray-200/50">
                <button 
                  onClick={() => navigateWeek('prev')}
                  className="w-8 h-8 rounded-lg flex items-center justify-center hover:bg-gray-100 transition-colors"
                >
                  <ChevronLeft className="w-4 h-4 text-gray-600" />
                </button>
                <button 
                  onClick={() => navigateWeek('next')}
                  className="w-8 h-8 rounded-lg flex items-center justify-center hover:bg-gray-100 transition-colors"
                >
                  <ChevronRight className="w-4 h-4 text-gray-600" />
                </button>
              </div>
            )}

            {/* Stats */}
            <div className="bg-white/80 backdrop-blur-sm rounded-xl px-4 py-2 border border-gray-200/50">
              <div className="flex items-center gap-4">
                <div className="text-center">
                  <div className="text-lg font-bold text-gray-900">{appointments.length}</div>
                  <div className="text-xs text-gray-500 font-medium">Appointments</div>
                </div>
                <div className="w-px h-6 bg-gray-300"></div>
                <div className="text-center">
                  <div className="text-lg font-bold text-blue-600">
                    {Math.round((appointments.length / (7 * 10)) * 100)}%
                  </div>
                  <div className="text-xs text-gray-500 font-medium">Capacity</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Enhanced Calendar Grid */}
      <div className="overflow-auto custom-scrollbar">
        <div className="min-w-[1000px]">
          {/* Days Header */}
          <div className="grid grid-cols-8 border-b border-gray-100 bg-gradient-to-r from-gray-50 to-blue-50/30 sticky top-0 z-10">
            <div className="p-4 text-sm font-semibold text-gray-700 flex items-center gap-2">
              <Clock className="w-4 h-4 text-gray-500" />
              Time Slots
            </div>
            {weekDays.map((day, index) => {
              const isDayToday = isToday(day);
              return (
                <div 
                  key={index} 
                  className={`p-4 text-center border-l border-gray-100 transition-all duration-200 ${
                    isDayToday ? 'bg-blue-500/10 border-blue-200' : ''
                  }`}
                >
                  <div className={`text-sm font-bold ${
                    isDayToday ? 'text-blue-700' : 'text-gray-900'
                  }`}>
                    {format(day, 'EEE')}
                  </div>
                  <div className={`text-xs font-medium mt-1 ${
                    isDayToday ? 'text-blue-600' : 'text-gray-500'
                  }`}>
                    {format(day, 'MMM d')}
                  </div>
                  {isDayToday && (
                    <div className="w-2 h-2 bg-blue-500 rounded-full mx-auto mt-2"></div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Time Slots Grid */}
          {timeSlots.map((slot, slotIndex) => (
            <div 
              key={slotIndex} 
              className="grid grid-cols-8 border-b border-gray-100 hover:bg-gray-50/50 transition-colors duration-200 group"
            >
              {/* Time Column */}
              <div className="p-4 text-sm font-medium text-gray-600 bg-gray-50/50 group-hover:bg-gray-100/50 transition-colors flex items-center gap-2">
                <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
                {slot.displayTime}
              </div>
              
              {/* Day Columns */}
              {weekDays.map((day, dayIndex) => {
                const isDayToday = isToday(day);
                const slotDate = new Date(day);
                slotDate.setHours(slot.hour, slot.minute, 0, 0);
                
                const dayAppointments = appointments.filter(apt => 
                  isSameDay(new Date(apt.startTime), day)
                );
                
                const slotAppointments = dayAppointments.filter(apt => {
                  const aptStart = new Date(apt.startTime);
                  return aptStart.getHours() === slot.hour && 
                         aptStart.getMinutes() === slot.minute;
                });

                return (
                  <div 
                    key={dayIndex} 
                    className={`p-3 min-h-[80px] border-l border-gray-100 relative transition-all duration-200 ${
                      isDayToday ? 'bg-blue-25/20' : 'bg-white'
                    } group-hover:bg-gray-50/30`}
                  >
                    {slotAppointments.map((apt) => (
                      <WeekAppointmentCard
                        key={apt.id}
                        appointment={apt}
                      />
                    ))}
                    
                    {/* Empty Slot Indicator */}
                    {slotAppointments.length === 0 && (
                      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <div className="w-6 h-6 rounded-lg bg-gray-100 flex items-center justify-center">
                          <Plus className="w-3 h-3 text-gray-400" />
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>

      {/* Enhanced Empty State */}
      {appointments.length === 0 && (
        <div className="p-16 text-center bg-gradient-to-br from-gray-50 to-blue-50/20">
          <div className="w-24 h-24 rounded-3xl bg-gray-100 flex items-center justify-center mx-auto mb-6">
            <Users className="w-10 h-10 text-gray-400" />
          </div>
          <h3 className="text-xl font-semibold text-gray-700 mb-3">Clear Schedule This Week</h3>
          <p className="text-gray-500 max-w-md mx-auto mb-6">
            No appointments scheduled from {format(weekDays[0], 'MMM d')} to {format(weekDays[6], 'MMM d')}. 
            Perfect time for new patient consultations.
          </p>
          <button className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-500 to-purple-500 text-white px-6 py-3 rounded-xl font-semibold hover:shadow-lg transition-all duration-300">
            <Calendar className="w-4 h-4" />
            Schedule New Appointment
          </button>
        </div>
      )}

      {/* Legend */}
      <div className="border-t border-gray-100 bg-gray-50/50 p-4">
        <div className="flex items-center justify-center gap-6 text-xs">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-blue-500 rounded"></div>
            <span className="text-gray-600 font-medium">Consultation</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-green-500 rounded"></div>
            <span className="text-gray-600 font-medium">Check-up</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-purple-500 rounded"></div>
            <span className="text-gray-600 font-medium">Follow-up</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-orange-500 rounded"></div>
            <span className="text-gray-600 font-medium">Emergency</span>
          </div>
        </div>
      </div>
    </div>
  );
}

// Plus icon component
const Plus = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
  </svg>
);

interface WeekAppointmentCardProps {
  appointment: PopulatedAppointment;
}

function WeekAppointmentCard({ appointment }: WeekAppointmentCardProps) {
  const colorClass = getAppointmentColor(appointment.type);
  const slotSpan = calculateAppointmentSlotSpan(appointment);
  const duration = Math.round(
    (new Date(appointment.endTime).getTime() - new Date(appointment.startTime).getTime()) / (1000 * 60)
  );

  return (
    <div
      className={`${colorClass} text-white rounded-xl p-3 mb-2 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-[1.02] cursor-pointer group relative overflow-hidden border-l-4 border-white/30`}
      style={{ minHeight: `${Math.max(slotSpan * 25, 70)}px` }}
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent opacity-50"></div>
      
      <div className="relative z-10">
        {/* Patient Name */}
        <div className="font-semibold text-sm truncate mb-1">
          {appointment.patient.name}
        </div>
        
        {/* Appointment Details */}
        <div className="text-xs opacity-90 space-y-1">
          <div className="truncate">{appointment.type}</div>
          <div className="flex items-center gap-1 font-medium">
            <Clock className="w-3 h-3" />
            {duration}m
          </div>
        </div>

        {/* Hover Actions */}
        <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <button className="w-6 h-6 rounded bg-white/20 hover:bg-white/30 flex items-center justify-center transition-colors">
            <MoreHorizontal className="w-3 h-3 text-white" />
          </button>
        </div>
      </div>
    </div>
  );
}

// Add custom scrollbar styles
const styles = `
  .custom-scrollbar::-webkit-scrollbar {
    width: 8px;
    height: 8px;
  }
  .custom-scrollbar::-webkit-scrollbar-track {
    background: #f1f5f9;
    border-radius: 4px;
  }
  .custom-scrollbar::-webkit-scrollbar-thumb {
    background: #cbd5e1;
    border-radius: 4px;
  }
  .custom-scrollbar::-webkit-scrollbar-thumb:hover {
    background: #94a3b8;
  }
`;

// Inject styles
if (typeof document !== 'undefined') {
  const styleSheet = document.createElement('style');
  styleSheet.innerText = styles;
  document.head.appendChild(styleSheet);
}