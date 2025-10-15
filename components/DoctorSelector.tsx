/**
 * DoctorSelector Component
 * 
 * Premium dropdown to select a doctor and display their details
 */

import React from 'react';
import type { Doctor } from '@/types';
import { Mail, Phone, Clock, User, Star, Award, Calendar } from 'lucide-react';

interface DoctorSelectorProps {
  doctors: Doctor[];
  selectedDoctorId: string;
  onDoctorChange: (doctorId: string) => void;
  selectedDoctor?: Doctor;
}

export function DoctorSelector({ 
  doctors, 
  selectedDoctorId, 
  onDoctorChange,
  selectedDoctor 
}: DoctorSelectorProps) {
  return (
    <div className="bg-white rounded-3xl shadow-xl p-8 border border-gray-100/80 backdrop-blur-sm">
      {/* Premium Header */}
      <div className="text-center mb-8">
        <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center mx-auto mb-4 shadow-lg shadow-blue-500/25">
          <User className="w-7 h-7 text-white" />
        </div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Choose Your Doctor</h2>
        <p className="text-gray-500 font-medium">Select from our team of medical experts</p>
      </div>
      
      {/* Enhanced Doctor Selection */}
      <div className="relative mb-8">
        <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
          <Award className="w-5 h-5 text-blue-500" />
        </div>
        <select
          value={selectedDoctorId}
          onChange={(e) => onDoctorChange(e.target.value)}
          className="w-full pl-12 pr-6 py-4 border-2 border-gray-200 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all duration-300 bg-gray-50/50 hover:bg-white hover:border-blue-300 text-gray-700 font-medium appearance-none cursor-pointer"
        >
          <option value="" className="text-gray-400">Select a specialist...</option>
          {doctors.map((doctor) => (
            <option key={doctor.id} value={doctor.id} className="py-2">
              Dr. {doctor.name} • {doctor.specialty}
            </option>
          ))}
        </select>
        <div className="absolute inset-y-0 right-4 flex items-center pointer-events-none">
          <div className="w-2 h-2 border-r-2 border-b-2 border-gray-400 rotate-45 transform -translate-y-1"></div>
        </div>
      </div>

      {/* Premium Doctor Details Card */}
      {selectedDoctor && (
        <div className="bg-gradient-to-br from-white to-blue-50/30 rounded-2xl p-6 border-2 border-blue-100/50 shadow-lg transition-all duration-500 animate-in fade-in">
          {/* Doctor Profile Header */}
          <div className="flex items-start gap-5 mb-6">
            <div className="relative">
              <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white font-bold text-2xl shadow-xl">
                {selectedDoctor.name.charAt(0)}
              </div>
              <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-green-500 rounded-full flex items-center justify-center border-2 border-white">
                <div className="w-2 h-2 bg-white rounded-full"></div>
              </div>
            </div>
            
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between mb-2">
                <div>
                  <h3 className="text-xl font-bold text-gray-900 truncate">
                    Dr. {selectedDoctor.name}
                  </h3>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-semibold">
                      {selectedDoctor.specialty}
                    </span>
                    <div className="flex items-center gap-1">
                      <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                      <span className="text-xs font-medium text-gray-600">4.9</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Contact Info */}
              <div className="flex items-center gap-4 flex-wrap">
                {selectedDoctor.email && (
                  <div className="flex items-center gap-2 text-sm text-gray-600 hover:text-blue-600 transition-colors cursor-pointer group">
                    <div className="w-8 h-8 rounded-lg bg-blue-100 flex items-center justify-center group-hover:bg-blue-500 transition-colors">
                      <Mail className="w-3 h-3 text-blue-500 group-hover:text-white transition-colors" />
                    </div>
                    <span className="font-medium">{selectedDoctor.email}</span>
                  </div>
                )}
                {selectedDoctor.phone && (
                  <div className="flex items-center gap-2 text-sm text-gray-600 hover:text-green-600 transition-colors cursor-pointer group">
                    <div className="w-8 h-8 rounded-lg bg-green-100 flex items-center justify-center group-hover:bg-green-500 transition-colors">
                      <Phone className="w-3 h-3 text-green-500 group-hover:text-white transition-colors" />
                    </div>
                    <span className="font-medium">{selectedDoctor.phone}</span>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Enhanced Working Hours */}
          <div className="pt-5 border-t border-gray-200/50">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-blue-100 flex items-center justify-center">
                <Clock className="w-5 h-5 text-blue-500" />
              </div>
              <div>
                <h4 className="text-lg font-semibold text-gray-900">Available Hours</h4>
                <p className="text-sm text-gray-500">Weekly schedule</p>
              </div>
            </div>
            
            <div className="grid gap-3">
              {Object.entries(selectedDoctor.workingHours).map(([day, hours]) => (
                <div key={day} className="flex items-center justify-between p-3 rounded-xl bg-white/80 border border-gray-100 hover:border-blue-200 transition-all duration-200 group">
                  <div className="flex items-center gap-3">
                    <Calendar className="w-4 h-4 text-gray-400 group-hover:text-blue-500 transition-colors" />
                    <span className="font-semibold text-gray-700 min-w-[100px]">{day}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="px-3 py-1 bg-blue-500/10 text-blue-700 rounded-lg text-sm font-bold">
                      {hours.start}
                    </span>
                    <span className="text-gray-400">-</span>
                    <span className="px-3 py-1 bg-purple-500/10 text-purple-700 rounded-lg text-sm font-bold">
                      {hours.end}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Action */}
          <div className="pt-5 border-t border-gray-200/50 mt-5">
            <button className="w-full py-3 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-xl font-semibold hover:shadow-lg hover:scale-[1.02] transition-all duration-300 flex items-center justify-center gap-2">
              <Calendar className="w-4 h-4" />
              Book Appointment
            </button>
          </div>
        </div>
      )}

      {/* Enhanced Empty State */}
      {!selectedDoctor && (
        <div className="text-center py-12 px-6 bg-gradient-to-br from-gray-50 to-blue-50/20 rounded-2xl border-2 border-dashed border-gray-200">
          <div className="w-20 h-20 rounded-2xl bg-gray-100 flex items-center justify-center mx-auto mb-4">
            <User className="w-8 h-8 text-gray-400" />
          </div>
          <h3 className="text-lg font-semibold text-gray-700 mb-2">No Doctor Selected</h3>
          <p className="text-gray-500 text-sm max-w-xs mx-auto">
            Choose a doctor from the dropdown above to view their profile and availability
          </p>
        </div>
      )}
    </div>
  );
}