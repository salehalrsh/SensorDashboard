import { motion } from 'motion/react';
import { Users } from 'lucide-react';

interface LiveCounterProps {
  count: number;
}

export function LiveCounter({ count }: LiveCounterProps) {
  return (
    <div className="bg-white/95 backdrop-blur-sm rounded-2xl shadow-xl p-8 border-2 border-amber-200/50">
      <div className="flex items-center gap-4 mb-4">
        <div className="p-3 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-xl shadow-lg">
          <Users className="w-8 h-8 text-white" />
        </div>
        <div>
          <h2 className="text-slate-900">Live Traffic</h2>
          <p className="text-slate-500 text-sm">People passing now</p>
        </div>
      </div>
      
      <div className="flex items-baseline gap-2">
        <motion.div
          key={count}
          initial={{ scale: 1.2, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="text-6xl text-blue-600"
        >
          {count}
        </motion.div>
        <span className="text-slate-500">people/min</span>
      </div>

      <div className="mt-4 pt-4 border-t border-slate-100">
        <div className="flex items-center gap-2 text-sm text-slate-600">
          <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse" />
          Real-time sensor data
        </div>
      </div>
    </div>
  );
}