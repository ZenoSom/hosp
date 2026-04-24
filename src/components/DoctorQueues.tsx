import React from 'react';
import { Doctor, Patient, Appointment } from '../types';
import { User, Calendar, Clock, Stethoscope } from 'lucide-react';
import { cn } from '../lib/utils';

interface DoctorQueuesProps {
  doctors: Doctor[];
  patients: Patient[];
  appointments: Appointment[];
  onResolve: (doctorId: string, patientId: string) => void;
}

export default function DoctorQueues({ doctors, patients, appointments, onResolve }: DoctorQueuesProps) {
  return (
    <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm h-full flex flex-col">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Stethoscope className="text-blue-600 w-5 h-5" />
          <h2 className="text-lg font-semibold text-slate-800">Doctor Performance</h2>
        </div>
        <div className="flex gap-1">
          {/* Top 3 Leaderboard Preview */}
          {[...doctors].sort((a, b) => b.score - a.score).slice(0, 3).map((d, idx) => (
            <div key={d.id} title={`${d.name}: ${d.score} pts`} className={cn(
              "w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold border",
              idx === 0 ? "bg-yellow-100 border-yellow-200 text-yellow-700" :
              idx === 1 ? "bg-slate-100 border-slate-200 text-slate-700" :
              "bg-orange-100 border-orange-200 text-orange-700"
            )}>
              {idx + 1}
            </div>
          ))}
        </div>
      </div>

      <div className="bg-slate-50 border border-slate-100 rounded-lg p-3 mb-6 flex items-center justify-between shadow-inner">
        <div className="text-[10px] text-slate-600 space-y-0.5">
          <p><strong>System Avg:</strong> Improved by 12%</p>
          <p><strong>Top Performer:</strong> {[...doctors].sort((a, b) => b.score - a.score)[0]?.name.split(' ')[1]}</p>
          <p><strong>Fastest Responder:</strong> {[...doctors].sort((a, b) => a.stats.avgResponseTime - b.stats.avgResponseTime)[0]?.name.split(' ')[1]}</p>
        </div>
        <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 border border-blue-200">
          <Calendar className="w-4 h-4" />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto space-y-6 custom-scrollbar pr-2">
        {doctors.map(doctor => {
          const doctorAppointments = appointments
            .filter(app => app.doctorId === doctor.id)
            .sort((a, b) => a.rankInQueue - b.rankInQueue);

          return (
            <div key={doctor.id} className="space-y-3">
              <div className="bg-slate-50 p-3 rounded-xl border border-slate-100 relative overflow-hidden group">
                {/* XP Progress Bar Background */}
                <div 
                  className="absolute bottom-0 left-0 h-0.5 bg-blue-500/20 transition-all duration-500" 
                  style={{ width: `${doctor.xp}%` }}
                />

                <div className="flex items-center justify-between relative z-10">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 shrink-0">
                      <User className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="text-sm font-bold text-slate-800">{doctor.name}</h3>
                        <span className="text-[10px] font-bold px-1.5 py-0.5 bg-blue-50 text-blue-600 rounded">Lvl {doctor.level}</span>
                      </div>
                      <div className="flex flex-col">
                        <p className="text-[9px] text-blue-600 font-bold uppercase tracking-wider">{doctor.specialist}</p>
                        <p className="text-[9px] text-slate-500 font-medium italic">{doctor.rank}</p>
                        <div className="flex gap-2 mt-1 text-[8px] text-slate-400 font-medium">
                          <span>Acc: {Math.round(doctor.stats.accuracy)}%</span>
                          <span>Resp: {doctor.stats.avgResponseTime.toFixed(1)}m</span>
                          <span>Crit: {doctor.stats.criticalCases}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center justify-end gap-1 text-slate-800 font-bold">
                      <span className="text-xs">{doctor.score.toLocaleString()}</span>
                      <p className="text-[8px] text-slate-400 uppercase">Pts</p>
                    </div>
                    <div className="flex gap-1 mt-1 justify-end">
                      {doctor.badges.map(badge => (
                        <div 
                          key={badge} 
                          title={badge}
                          className="w-4 h-4 bg-white rounded-full border border-slate-200 flex items-center justify-center shadow-sm"
                        >
                          <div className={cn(
                            "w-2 h-2 rounded-full",
                            badge === 'Fast Responder' ? "bg-emerald-400" :
                            badge === 'High Accuracy' ? "bg-blue-400" : "bg-purple-400"
                          )} />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-2 pl-4">
                {doctorAppointments.length === 0 ? (
                  <p className="text-[10px] text-slate-400 italic">No active cases in queue</p>
                ) : (
                  doctorAppointments.map((app, idx) => {
                    const patient = patients.find(p => p.id === app.patientId);
                    if (!patient) return null;

                    return (
                      <div
                        key={app.id}
                        className={cn(
                          "flex items-center justify-between p-2 rounded-lg border text-xs group/item transition-all duration-200",
                          patient.priorityLevel === 'Critical' ? "bg-red-50/50 border-red-100 hover:bg-red-50" :
                          patient.priorityLevel === 'Urgent' ? "bg-orange-50/50 border-orange-100 hover:bg-orange-50" :
                          "bg-emerald-50/50 border-emerald-100 hover:bg-emerald-50"
                        )}
                      >
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-slate-400">#{idx + 1}</span>
                          <span className="font-medium text-slate-700">{patient.name}</span>
                        </div>
                        <div className="flex items-center gap-3">
                          <button 
                            onClick={() => onResolve(doctor.id, patient.id)}
                            className="opacity-0 group-hover/item:opacity-100 transition-opacity bg-white border border-slate-200 text-[10px] font-bold px-2 py-0.5 rounded text-slate-600 hover:text-blue-600 hover:border-blue-200 shadow-sm"
                          >
                            Resolve
                          </button>
                          <div className="flex items-center gap-3 text-[10px] text-slate-500">
                            <div className="flex items-center gap-1">
                              <Clock className="w-3 h-3" />
                              {app.slot.time}
                            </div>
                            <div className={cn(
                              "w-2 h-2 rounded-full",
                              patient.priorityLevel === 'Critical' ? "bg-red-500" :
                              patient.priorityLevel === 'Urgent' ? "bg-orange-400" :
                              "bg-emerald-500"
                            )} />
                          </div>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
