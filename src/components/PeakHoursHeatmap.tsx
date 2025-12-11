import { Flame } from 'lucide-react';

interface PeakHoursHeatmapProps {
  data: number[][];
}

export function PeakHoursHeatmap({ data }: PeakHoursHeatmapProps) {
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const hours = Array.from({ length: 24 }, (_, i) => i);

  const getIntensityColor = (value: number) => {
    if (value === 0) return 'bg-slate-100';
    if (value < 20) return 'bg-emerald-200';
    if (value < 40) return 'bg-emerald-400';
    if (value < 60) return 'bg-emerald-500';
    if (value < 80) return 'bg-emerald-600';
    return 'bg-emerald-700';
  };

  const getTextColor = (value: number) => {
    return value >= 40 ? 'text-white' : 'text-slate-700';
  };

  return (
    <div className="bg-white/95 backdrop-blur-sm rounded-2xl shadow-xl p-6 border-2 border-amber-200/50">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 bg-orange-100 rounded-lg">
          <Flame className="w-5 h-5 text-orange-600" />
        </div>
        <div>
          <h2 className="text-slate-900">Traffic Peak Hours</h2>
          <p className="text-sm text-slate-500">Weekly traffic intensity heatmap</p>
        </div>
      </div>

      <div className="overflow-x-auto">
        <div className="min-w-max">
          {/* Hour labels */}
          <div className="flex gap-1 mb-2 ml-12">
            {hours.map(hour => (
              <div key={hour} className="w-8 text-center text-xs text-slate-500">
                {hour % 3 === 0 ? hour : ''}
              </div>
            ))}
          </div>

          {/* Heatmap grid */}
          {days.map((day, dayIndex) => (
            <div key={day} className="flex gap-1 mb-1 items-center">
              <div className="w-10 text-sm text-slate-600">{day}</div>
              {hours.map(hour => {
                const value = data[dayIndex]?.[hour] || 0;
                return (
                  <div
                    key={`${day}-${hour}`}
                    className={`w-8 h-8 rounded ${getIntensityColor(value)} ${getTextColor(value)} flex items-center justify-center text-xs transition-all hover:scale-110 cursor-pointer`}
                    title={`${day} ${hour}:00 - ${value} visitors`}
                  >
                    {value > 0 ? value : ''}
                  </div>
                );
              })}
            </div>
          ))}

          {/* Legend */}
          <div className="flex items-center gap-4 mt-6 justify-center">
            <span className="text-sm text-slate-600">Less</span>
            <div className="flex gap-1">
              <div className="w-6 h-6 rounded bg-slate-100 border border-slate-200" />
              <div className="w-6 h-6 rounded bg-emerald-200" />
              <div className="w-6 h-6 rounded bg-emerald-400" />
              <div className="w-6 h-6 rounded bg-emerald-500" />
              <div className="w-6 h-6 rounded bg-emerald-600" />
              <div className="w-6 h-6 rounded bg-emerald-700" />
            </div>
            <span className="text-sm text-slate-600">More</span>
          </div>
        </div>
      </div>
    </div>
  );
}