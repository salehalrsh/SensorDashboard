// Generate simulated sensor data
export function generateSensorData() {
  const now = new Date();
  const currentHour = now.getHours();
  
  // Generate realistic hourly patterns
  const getHourlyMultiplier = (hour: number) => {
    // Morning rush: 7-9am
    if (hour >= 7 && hour <= 9) return 1.5;
    // Lunch: 12-2pm
    if (hour >= 12 && hour <= 14) return 1.8;
    // Evening rush: 5-7pm
    if (hour >= 17 && hour <= 19) return 2.0;
    // Night: 10pm-6am
    if (hour >= 22 || hour <= 6) return 0.3;
    // Default
    return 1.0;
  };

  // Generate realtime data for chart (last 20 readings)
  const realtime = [];
  for (let i = 19; i >= 0; i--) {
    const time = new Date(now.getTime() - i * 3000);
    const timeStr = `${time.getHours().toString().padStart(2, '0')}:${time.getMinutes().toString().padStart(2, '0')}`;
    const baseCount = Math.floor(Math.random() * 10);
    const multiplier = getHourlyMultiplier(time.getHours());
    const count = Math.floor(baseCount * multiplier);
    realtime.push({ time: timeStr, count });
  }

  // Calculate totals
  let todayTotal = 0;
  for (let hour = 0; hour <= currentHour; hour++) {
    const multiplier = getHourlyMultiplier(hour);
    todayTotal += Math.floor((Math.random() * 300 + 200) * multiplier);
  }

  const weekTotal = todayTotal * 7 + Math.floor(Math.random() * 5000);
  const monthTotal = weekTotal * 4 + Math.floor(Math.random() * 10000);

  return {
    realtime,
    todayTotal,
    weekTotal,
    monthTotal,
  };
}

// Calculate peak hours heatmap data
export function calculatePeakHours(): number[][] {
  const data: number[][] = [];
  
  for (let day = 0; day < 7; day++) {
    const dayData: number[] = [];
    const isWeekend = day >= 5;
    
    for (let hour = 0; hour < 24; hour++) {
      let traffic = 0;
      
      // Weekend patterns
      if (isWeekend) {
        if (hour >= 10 && hour <= 15) {
          traffic = Math.floor(Math.random() * 40 + 40); // 40-80
        } else if (hour >= 17 && hour <= 21) {
          traffic = Math.floor(Math.random() * 30 + 30); // 30-60
        } else if (hour >= 7 && hour <= 9) {
          traffic = Math.floor(Math.random() * 20 + 10); // 10-30
        } else if (hour >= 22 || hour <= 6) {
          traffic = Math.floor(Math.random() * 5); // 0-5
        } else {
          traffic = Math.floor(Math.random() * 25 + 15); // 15-40
        }
      }
      // Weekday patterns
      else {
        if (hour >= 7 && hour <= 9) {
          traffic = Math.floor(Math.random() * 30 + 50); // 50-80 (morning rush)
        } else if (hour >= 12 && hour <= 14) {
          traffic = Math.floor(Math.random() * 35 + 45); // 45-80 (lunch)
        } else if (hour >= 17 && hour <= 19) {
          traffic = Math.floor(Math.random() * 40 + 60); // 60-100 (evening rush)
        } else if (hour >= 22 || hour <= 6) {
          traffic = Math.floor(Math.random() * 5); // 0-5 (night)
        } else if (hour >= 9 && hour <= 17) {
          traffic = Math.floor(Math.random() * 25 + 25); // 25-50 (work hours)
        } else {
          traffic = Math.floor(Math.random() * 20 + 10); // 10-30
        }
      }
      
      dayData.push(traffic);
    }
    
    data.push(dayData);
  }
  
  return data;
}

// Predict future traffic
export function predictTraffic(currentTotal: number): {
  nextHour: number;
  today: number;
  trend: 'up' | 'down' | 'stable';
} {
  const now = new Date();
  const currentHour = now.getHours();
  
  // Predict next hour based on typical patterns
  let nextHourBase = 0;
  if (currentHour >= 7 && currentHour <= 9) {
    nextHourBase = Math.floor(Math.random() * 100 + 250); // Morning rush
  } else if (currentHour >= 12 && currentHour <= 14) {
    nextHourBase = Math.floor(Math.random() * 120 + 280); // Lunch
  } else if (currentHour >= 17 && currentHour <= 19) {
    nextHourBase = Math.floor(Math.random() * 150 + 350); // Evening rush
  } else if (currentHour >= 22 || currentHour <= 6) {
    nextHourBase = Math.floor(Math.random() * 30 + 20); // Night
  } else {
    nextHourBase = Math.floor(Math.random() * 80 + 150); // Normal
  }
  
  // Predict end-of-day total
  const hoursRemaining = 24 - currentHour;
  const avgPerHour = currentTotal / Math.max(currentHour, 1);
  const projectedRemaining = avgPerHour * hoursRemaining;
  const todayPrediction = Math.floor(currentTotal + projectedRemaining + (Math.random() * 500 - 250));
  
  // Determine trend
  let trend: 'up' | 'down' | 'stable' = 'stable';
  if (currentHour >= 6 && currentHour <= 12) {
    trend = 'up';
  } else if (currentHour >= 19 && currentHour <= 23) {
    trend = 'down';
  } else {
    const random = Math.random();
    if (random > 0.6) trend = 'up';
    else if (random < 0.4) trend = 'down';
  }
  
  return {
    nextHour: nextHourBase,
    today: todayPrediction,
    trend,
  };
}
