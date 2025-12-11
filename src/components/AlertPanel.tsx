import { AlertTriangle, X, Bell } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface Alert {
  id: string;
  message: string;
  time: string;
  severity: 'warning' | 'critical';
}

interface AlertPanelProps {
  alerts: Alert[];
  onDismiss: (id: string) => void;
}

export function AlertPanel({ alerts, onDismiss }: AlertPanelProps) {
  return (
    <div className="bg-white/95 backdrop-blur-sm rounded-2xl shadow-xl p-6 border-2 border-red-200/50">
      <div className="flex items-center gap-3 mb-4">
        <div className="p-2 bg-red-100 rounded-lg">
          <Bell className="w-5 h-5 text-red-600" />
        </div>
        <div>
          <h2 className="text-slate-900">Traffic Alerts</h2>
          <p className="text-sm text-slate-500">High traffic notifications</p>
        </div>
      </div>

      <div className="space-y-2">
        <AnimatePresence>
          {alerts.map((alert) => (
            <motion.div
              key={alert.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className={`p-4 rounded-xl flex items-start gap-3 ${
                alert.severity === 'critical'
                  ? 'bg-red-50 border border-red-200'
                  : 'bg-amber-50 border border-amber-200'
              }`}
            >
              <AlertTriangle
                className={`w-5 h-5 mt-0.5 ${
                  alert.severity === 'critical' ? 'text-red-600' : 'text-amber-600'
                }`}
              />
              <div className="flex-1">
                <div className="text-sm text-slate-900">{alert.message}</div>
                <div className="text-xs text-slate-500 mt-1">{alert.time}</div>
              </div>
              <button
                onClick={() => onDismiss(alert.id)}
                className="p-1 hover:bg-white rounded transition-colors"
              >
                <X className="w-4 h-4 text-slate-400" />
              </button>
            </motion.div>
          ))}
        </AnimatePresence>

        {alerts.length === 0 && (
          <div className="text-center py-8 text-slate-400">
            No active alerts
          </div>
        )}
      </div>
    </div>
  );
}