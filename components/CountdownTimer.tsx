
import React, { useState, useEffect } from 'react';

const CountdownTimer: React.FC = () => {
  const targetDate = new Date('2026-01-08T10:00:00').getTime();
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
    expired: false
  });

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date().getTime();
      const difference = targetDate - now;

      if (difference <= 0) {
        clearInterval(timer);
        setTimeLeft(prev => ({ ...prev, expired: true }));
      } else {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((difference % (1000 * 60)) / 1000),
          expired: false
        });
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [targetDate]);

  if (timeLeft.expired) {
    return (
      <div className="flex flex-col items-center bg-red-50 border border-red-200 rounded-lg p-2 px-4">
        <span className="text-red-600 font-bold text-xs">صلاحية الفاتورة منتهية</span>
      </div>
    );
  }

  const TimeUnit = ({ value, label }: { value: number, label: string }) => (
    <div className="flex flex-col items-center min-w-[40px] md:min-w-[50px]">
      <span className="text-lg md:text-xl font-black text-[#1a1124] leading-none">
        {String(value).padStart(2, '0')}
      </span>
      <span className="text-[9px] md:text-[10px] text-gray-500 font-bold">{label}</span>
    </div>
  );

  return (
    <div className="flex flex-col items-center md:items-end">
      <div className="text-[10px] md:text-xs font-bold text-[#b59a5a] mb-1">تنتهي صلاحية الفاتورة خلال:</div>
      <div className="flex items-center gap-1 md:gap-2 bg-gray-50 border border-gray-200 rounded-xl p-2 md:p-3 shadow-inner">
        <TimeUnit value={timeLeft.seconds} label="ثانية" />
        <span className="text-[#b59a5a] font-bold pb-4">:</span>
        <TimeUnit value={timeLeft.minutes} label="دقيقة" />
        <span className="text-[#b59a5a] font-bold pb-4">:</span>
        <TimeUnit value={timeLeft.hours} label="ساعة" />
        <span className="text-[#b59a5a] font-bold pb-4">:</span>
        <TimeUnit value={timeLeft.days} label="يوم" />
      </div>
    </div>
  );
};

export default CountdownTimer;
