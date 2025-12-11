import { TrendingUp, TrendingDown, Minus, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';

interface TrafficPredictionProps {
  prediction: {
    nextHour: number;
    today: number;
    trend: 'up' | 'down' | 'stable';
  };
}

export function TrafficPrediction({ prediction }: TrafficPredictionProps) {
  const getTrendIcon = () => {
    switch (prediction.trend) {
      case 'up':
        return <TrendingUp className="w-5 h-5 text-emerald-600" />;
      case 'down':
        return <TrendingDown className="w-5 h-5 text-red-600" />;
      default:
        return <Minus className="w-5 h-5 text-slate-600" />;
    }
  };

  const getTrendColor = () => {
    switch (prediction.trend) {
      case 'up':
        return 'text-emerald-700 bg-emerald-50';
      case 'down':
        return 'text-red-600 bg-red-50';
      default:
        return 'text-slate-600 bg-slate-50';
    }
  };

  const getTrendText = () => {
    switch (prediction.trend) {
      case 'up':
        return 'Increasing';
      case 'down':
        return 'Decreasing';
      default:
        return 'Stable';
    }
  };

  return (
    <div className="bg-white/95 backdrop-blur-sm rounded-2xl shadow-xl p-6 border-2 border-teal-200/50">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 bg-gradient-to-br from-amber-400 to-amber-500 rounded-lg shadow-lg">
          <Sparkles className="w-5 h-5 text-white" />
        </div>
        <div>
          <h2 className="text-slate-900">Traffic Prediction</h2>
          <p className="text-sm text-slate-500">AI-powered forecast</p>
        </div>
      </div>

      <div className="space-y-6">
        {/* Next Hour Prediction */}
        <div className="p-4 bg-gradient-to-br from-emerald-50 to-teal-50 rounded-xl border border-emerald-100">
          <div className="text-sm text-slate-600 mb-2">Expected Next Hour</div>
          <motion.div
            key={prediction.nextHour}
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="text-3xl text-slate-900"
          >
            ~{prediction.nextHour.toLocaleString()}
          </motion.div>
          <div className="text-sm text-slate-500 mt-1">visitors</div>
        </div>

        {/* Today's Forecast */}
        <div className="p-4 bg-gradient-to-br from-amber-50 to-orange-50 rounded-xl border border-amber-100">
          <div className="text-sm text-slate-600 mb-2">Expected Today Total</div>
          <div className="text-3xl text-slate-900">
            ~{prediction.today.toLocaleString()}
          </div>
          <div className="text-sm text-slate-500 mt-1">visitors</div>
        </div>

        {/* Trend Indicator */}
        <div className={`p-4 rounded-xl ${getTrendColor()} flex items-center justify-between`}>
          <div>
            <div className="text-sm mb-1">Traffic Trend</div>
            <div className="text-lg">{getTrendText()}</div>
          </div>
          <div className="p-2 bg-white rounded-lg">
            {getTrendIcon()}
          </div>
        </div>
      </div>

      <div className="mt-6 pt-4 border-t border-slate-100">
        <div className="text-xs text-slate-500">
          Predictions based on historical patterns and current traffic flow
        </div>
      </div>
    </div>
  );
}