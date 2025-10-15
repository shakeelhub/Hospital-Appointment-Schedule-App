/**
 * DayView Component
 * 
 * Premium day calendar view with enhanced visuals and interactions
 */

import React from 'react';
import type { PopulatedAppointment } from '@/types';
import { 
  useDayAppointments, 
  getAppointmentColor, 
  getStatusColor,
  calculateAppointmentSlotSpan,
  getAppointmentsForSlot
} from '@/hooks/useAppointments';
import { format } from 'date-fns';
import { Clock, User, Calendar, AlertCircle, CheckCircle2, Clock4 } from 'lucide-react';

interface DayViewProps {
  doctorId: string;
  date: Date;
}

export function DayView({ doctorId, date }: DayViewProps) {
  const { appointments, timeSlots, loading, error } = useDayAppointments(doctorId, date);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96 bg-gradient-to-br from-gray-50 to-blue-50/30 rounded-2xl">
        <div className="text-center">
          <div className="w-16 h-16 rounded-2xl bg-blue-100 flex items-center justify-center mx-auto mb-4">
            <Clock className="w-8 h-8 text-blue-500 animate-pulse" />
          </div>
          <h3 className="text-lg font-semibold text-gray-700 mb-2">Loading Schedule</h3>
          <p className="text-gray-500 text-sm">Fetching appointments...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center h-96 bg-gradient-to-br from-red-50 to-pink-50/30 rounded-2xl border-2 border-red-100">
        <div className="text-center">
          <div className="w-16 h-16 rounded-2xl bg-red-100 flex items-center justify-center mx-auto mb-4">
            <AlertCircle className="w-8 h-8 text-red-500" />
          </div>
          <h3 className="text-lg font-semibold text-gray-700 mb-2">Unable to Load</h3>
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
                {format(date, 'EEEE, MMMM d, yyyy')}
              </h2>
              <div className="flex items-center gap-4 mt-1">
                <p className="text-sm text-gray-600 font-medium">
                  {appointments.length} appointment{appointments.length !== 1 ? 's' : ''} scheduled
                </p>
                <div className="w-1 h-1 bg-gray-400 rounded-full"></div>
                <p className="text-sm text-gray-600">
                  {timeSlots[0].displayTime} - {timeSlots[timeSlots.length - 1].displayTime}
                </p>
              </div>
            </div>
          </div>
          
          {/* Stats Badge */}
          <div className="bg-white/80 backdrop-blur-sm rounded-xl px-4 py-2 border border-gray-200/50">
            <div className="text-center">
              <div className="text-lg font-bold text-gray-900">{appointments.length}</div>
              <div className="text-xs text-gray-500 font-medium">Total</div>
            </div>
          </div>
        </div>
      </div>

      {/* Enhanced Calendar Grid */}
      <div className="overflow-auto max-h-[600px] custom-scrollbar">
        <div className="grid grid-cols-[120px_1fr] divide-y divide-gray-100">
          {timeSlots.map((slot, index) => {
            const slotsAppointments = getAppointmentsForSlot(appointments, slot.startTime);
            const isCurrentHour = new Date().getHours() === slot.hour;
            
            return (
              <React.Fragment key={index}>
                {/* Time Slot Header */}
                <div className={`p-4 text-sm font-semibold transition-all duration-200 ${
                  isCurrentHour 
                    ? 'bg-blue-50 text-blue-700 border-r-2 border-blue-500' 
                    : 'bg-gray-50 text-gray-600'
                }`}>
                  <div className="flex items-center gap-2">
                    <Clock className={`w-4 h-4 ${
                      isCurrentHour ? 'text-blue-500' : 'text-gray-400'
                    }`} />
                    {slot.displayTime}
                  </div>
                </div>
                
                {/* Appointment Slots */}
                <div className={`p-3 min-h-[80px] relative transition-all duration-200 ${
                  isCurrentHour ? 'bg-blue-25/30' : 'bg-white'
                }`}>
                  {slotsAppointments.map((apt) => {
                    const aptStart = new Date(apt.startTime);
                    const isFirstSlot = aptStart.getHours() === slot.hour && 
                                       aptStart.getMinutes() === slot.minute;
                    
                    if (!isFirstSlot) return null;

                    const slotSpan = calculateAppointmentSlotSpan(apt);
                    const duration = Math.round(
                      (new Date(apt.endTime).getTime() - aptStart.getTime()) / (1000 * 60)
                    );

                    return (
                      <AppointmentCard
                        key={apt.id}
                        appointment={apt}
                        duration={duration}
                        slotSpan={slotSpan}
                      />
                    );
                  })}
                  
                  {/* Empty slot indicator */}
                  {slotsAppointments.length === 0 && (
                    <div className="flex items-center justify-center h-full text-gray-400 text-sm">
                      <span className="opacity-0 hover:opacity-100 transition-opacity">
                        Available slot
                      </span>
                    </div>
                  )}
                </div>
              </React.Fragment>
            );
          })}
        </div>
      </div>

      {/* Enhanced Empty State */}
      {appointments.length === 0 && (
        <div className="p-16 text-center bg-gradient-to-br from-gray-50 to-blue-50/20">
          <div className="w-24 h-24 rounded-3xl bg-gray-100 flex items-center justify-center mx-auto mb-6">
            <Calendar className="w-10 h-10 text-gray-400" />
          </div>
          <h3 className="text-xl font-semibold text-gray-700 mb-3">No Appointments Today</h3>
          <p className="text-gray-500 max-w-md mx-auto mb-6">
            There are no scheduled appointments for {format(date, 'MMMM d, yyyy')}. 
            The schedule is clear and available for new bookings.
          </p>
          <button className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-500 to-purple-500 text-white px-6 py-3 rounded-xl font-semibold hover:shadow-lg transition-all duration-300">
            <User className="w-4 h-4" />
            Schedule New Appointment
          </button>
        </div>
      )}
    </div>
  );
}

interface AppointmentCardProps {
  appointment: PopulatedAppointment;
  duration: number;
  slotSpan: number;
}

function AppointmentCard({ appointment, duration, slotSpan }: AppointmentCardProps) {
  const colorClass = getAppointmentColor(appointment.type);
  const statusClass = getStatusColor(appointment.status);
  
  const getStatusIcon = (status: string) => {
    switch (status.toLowerCase()) {
      case 'confirmed':
        return <CheckCircle2 className="w-3 h-3" />;
      case 'pending':
        return <Clock4 className="w-3 h-3" />;
      default:
        return <Clock className="w-3 h-3" />;
    }
  };

  return (
    <div
      className={`${colorClass} text-white rounded-2xl p-4 mb-3 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-[1.02] border-l-4 border-white/30 relative overflow-hidden group cursor-pointer`}
      style={{ minHeight: `${Math.max(slotSpan * 70, 100)}px` }}
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent opacity-50"></div>
      
      <div className="relative z-10">
        {/* Header */}
        <div className="flex items-start justify-between mb-3">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-8 h-8 rounded-lg bg-white/20 flex items-center justify-center">
                <User className="w-4 h-4 text-white" />
              </div>
              <h3 className="font-bold text-sm truncate">
                {appointment.patient.name}
              </h3>
            </div>
            <span className="text-xs font-medium bg-white/20 px-2 py-1 rounded-lg">
              {appointment.type}
            </span>
          </div>
          
          {/* Status Badge */}
          <span className={`${statusClass} text-xs px-3 py-2 rounded-xl font-semibold flex items-center gap-1.5 min-w-[100px] justify-center backdrop-blur-sm`}>
            {getStatusIcon(appointment.status)}
            {appointment.status}
          </span>
        </div>
        
        {/* Appointment Details */}
        <div className="space-y-2.5">
          <div className="flex items-center gap-3 text-xs font-medium">
            <div className="flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-white/80" />
              <span>{duration} min</span>
            </div>
            <div className="w-1 h-1 bg-white/50 rounded-full"></div>
            <div className="flex items-center gap-1.5">
              <span className="text-white/80">🕐</span>
              <span>
                {format(new Date(appointment.startTime), 'h:mm a')} - 
                {format(new Date(appointment.endTime), 'h:mm a')}
              </span>
            </div>
          </div>

          {/* Notes Section */}
          {appointment.notes && (
            <div className="mt-3 pt-3 border-t border-white/20">
              <p className="text-xs leading-relaxed opacity-90 line-clamp-2">
                {appointment.notes}
              </p>
            </div>
          )}

          {/* Quick Actions */}
          <div className="flex items-center gap-2 mt-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <button className="text-xs bg-white/20 hover:bg-white/30 px-2 py-1 rounded-lg transition-colors">
              View Details
            </button>
            <button className="text-xs bg-white/20 hover:bg-white/30 px-2 py-1 rounded-lg transition-colors">
              Reschedule
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// Add custom scrollbar styles
const styles = `
  .custom-scrollbar::-webkit-scrollbar {
    width: 6px;
  }
  .custom-scrollbar::-webkit-scrollbar-track {
    background: #f1f5f9;
    border-radius: 3px;
  }
  .custom-scrollbar::-webkit-scrollbar-thumb {
    background: #cbd5e1;
    border-radius: 3px;
  }
  .custom-scrollbar::-webkit-scrollbar-thumb:hover {
    background: #94a3b8;
  }
  .line-clamp-2 {
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }
`;

// Inject styles
if (typeof document !== 'undefined') {
  const styleSheet = document.createElement('style');
  styleSheet.innerText = styles;
  document.head.appendChild(styleSheet);
}