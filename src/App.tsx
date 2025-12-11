import { useState, useEffect } from 'react';
import { LiveCounter } from './components/LiveCounter';
import { PeriodTotals } from './components/PeriodTotals';
import { TrafficChart } from './components/TrafficChart';
import { PeakHoursHeatmap } from './components/PeakHoursHeatmap';
import { TrafficPrediction } from './components/TrafficPrediction';
import { AlertPanel } from './components/AlertPanel';
import { generateSensorData, calculatePeakHours, predictTraffic } from './utils/dataUtils';

export default function App() {
  const [liveCount, setLiveCount] = useState(0);
  const [realtimeData, setRealtimeData] = useState<Array<{ time: string; count: number }>>([]);
  const [todayTotal, setTodayTotal] = useState(0);
  const [weekTotal, setWeekTotal] = useState(0);
  const [monthTotal, setMonthTotal] = useState(0);
  const [peakHours, setPeakHours] = useState<number[][]>([]);
  const [prediction, setPrediction] = useState({ nextHour: 0, today: 0, trend: 'stable' as 'up' | 'down' | 'stable' });
  const [alerts, setAlerts] = useState<Array<{ id: string; message: string; time: string; severity: 'warning' | 'critical' }>>([]);

  // Initialize data
  useEffect(() => {
    const initialData = generateSensorData();
    setRealtimeData(initialData.realtime);
    setTodayTotal(initialData.todayTotal);
    setWeekTotal(initialData.weekTotal);
    setMonthTotal(initialData.monthTotal);
    setPeakHours(calculatePeakHours());
    setPrediction(predictTraffic(initialData.todayTotal));
  }, []);

  // Simulate real-time sensor updates
  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date();
      const timeStr = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;
      
      // Simulate sensor reading (0-15 people passing in interval)
      const newCount = Math.floor(Math.random() * 16);
      setLiveCount(newCount);

      // Update realtime chart data
      setRealtimeData(prev => {
        const updated = [...prev, { time: timeStr, count: newCount }];
        return updated.slice(-20); // Keep last 20 readings
      });

      // Update totals
      setTodayTotal(prev => prev + newCount);
      setWeekTotal(prev => prev + newCount);
      setMonthTotal(prev => prev + newCount);

      // Check for traffic spikes (threshold: 12+)
      if (newCount >= 12) {
        const newAlert = {
          id: Date.now().toString(),
          message: `High traffic detected: ${newCount} people in last minute`,
          time: timeStr,
          severity: newCount >= 14 ? 'critical' as const : 'warning' as const
        };
        setAlerts(prev => [newAlert, ...prev].slice(0, 5));
      }

      // Update prediction periodically
      if (Math.random() > 0.8) {
        setPrediction(prev => predictTraffic(todayTotal));
      }
    }, 3000); // Update every 3 seconds

    return () => clearInterval(interval);
  }, [todayTotal]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-900 via-emerald-800 to-teal-900 p-6 relative overflow-hidden">
      {/* Saudi-inspired decorative elements */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        {/* Palm frond patterns */}
        <div className="absolute top-0 right-0 w-96 h-96 opacity-10">
          <svg viewBox="0 0 200 200" className="w-full h-full">
            <path d="M100,100 Q120,60 140,40 M100,100 Q130,70 150,60 M100,100 Q125,80 145,75" 
                  stroke="currentColor" strokeWidth="2" fill="none" className="text-amber-300"/>
            <path d="M100,100 Q80,60 60,40 M100,100 Q70,70 50,60 M100,100 Q75,80 55,75" 
                  stroke="currentColor" strokeWidth="2" fill="none" className="text-amber-300"/>
            <path d="M100,100 Q110,50 110,20 M100,100 Q105,60 105,30" 
                  stroke="currentColor" strokeWidth="2" fill="none" className="text-amber-300"/>
          </svg>
        </div>
        
        <div className="absolute bottom-0 left-0 w-96 h-96 opacity-10 rotate-180">
          <svg viewBox="0 0 200 200" className="w-full h-full">
            <path d="M100,100 Q120,60 140,40 M100,100 Q130,70 150,60 M100,100 Q125,80 145,75" 
                  stroke="currentColor" strokeWidth="2" fill="none" className="text-amber-300"/>
            <path d="M100,100 Q80,60 60,40 M100,100 Q70,70 50,60 M100,100 Q75,80 55,75" 
                  stroke="currentColor" strokeWidth="2" fill="none" className="text-amber-300"/>
            <path d="M100,100 Q110,50 110,20 M100,100 Q105,60 105,30" 
                  stroke="currentColor" strokeWidth="2" fill="none" className="text-amber-300"/>
          </svg>
        </div>

        {/* Islamic geometric pattern overlay */}
        <div className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: `radial-gradient(circle at 25px 25px, rgba(251, 191, 36, 0.3) 2%, transparent 0%), 
                             radial-gradient(circle at 75px 75px, rgba(251, 191, 36, 0.3) 2%, transparent 0%)`,
            backgroundSize: '100px 100px'
          }}
        />
        
        {/* Gold accent lines */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-amber-400 to-transparent opacity-30"/>
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-amber-400 to-transparent opacity-30"/>
      </div>
      
      <div className="max-w-7xl mx-auto space-y-6 relative z-10">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-white">People Counting Analytics</h1>
            <p className="text-emerald-100 mt-1">Real-time traffic monitoring and insights</p>
          </div>
          <div className="px-4 py-2 bg-amber-500/20 text-amber-200 rounded-lg flex items-center gap-2 border border-amber-400/30">
            <div className="w-2 h-2 bg-amber-500 rounded-full animate-pulse" />
            Sensor Active
          </div>
        </div>

        {/* Alert Panel */}
        {alerts.length > 0 && <AlertPanel alerts={alerts} onDismiss={(id) => setAlerts(prev => prev.filter(a => a.id !== id))} />}

        {/* Live Counter */}
        <LiveCounter count={liveCount} />

        {/* Period Totals */}
        <PeriodTotals today={todayTotal} week={weekTotal} month={monthTotal} />

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <TrafficChart data={realtimeData} />
          <TrafficPrediction prediction={prediction} />
        </div>

        {/* Peak Hours Heatmap */}
        <PeakHoursHeatmap data={peakHours} />
      </div>
    </div>
  );
}