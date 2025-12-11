import { Calendar, TrendingUp, BarChart3 } from 'lucide-react';
import { motion } from 'motion/react';

interface PeriodTotalsProps {
  today: number;
  week: number;
  month: number;
}

export function PeriodTotals({ today, week, month }: PeriodTotalsProps) {
  const stats = [
    {
      label: 'Today',
      value: today,
      icon: Calendar,
      color: 'bg-emerald-100 text-emerald-700',
      bgColor: 'bg-white/95 backdrop-blur-sm border-2 border-emerald-200/50',
    },
    {
      label: 'This Week',
      value: week,
      icon: TrendingUp,
      color: 'bg-teal-100 text-teal-700',
      bgColor: 'bg-white/95 backdrop-blur-sm border-2 border-teal-200/50',
    },
    {
      label: 'This Month',
      value: month,
      icon: BarChart3,
      color: 'bg-amber-100 text-amber-700',
      bgColor: 'bg-white/95 backdrop-blur-sm border-2 border-amber-200/50',
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {stats.map((stat, index) => (
        <motion.div
          key={stat.label}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
          className={`${stat.bgColor} rounded-2xl p-6 shadow-xl`}
        >
          <div className="flex items-center gap-3 mb-4">
            <div className={`p-2 rounded-lg ${stat.color}`}>
              <stat.icon className="w-5 h-5" />
            </div>
            <span className="text-slate-700">{stat.label}</span>
          </div>
          <div className="text-4xl text-slate-900">
            {stat.value.toLocaleString()}
          </div>
          <div className="text-sm text-slate-500 mt-1">total visitors</div>
        </motion.div>
      ))}
    </div>
  );
}