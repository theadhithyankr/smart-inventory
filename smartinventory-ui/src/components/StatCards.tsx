import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { PackageSearch, Boxes, AlertTriangle } from 'lucide-react';
import { Item } from '../types';

interface StatCardsProps {
  items: Item[];
  lowStockItems: Item[];
}

function AnimatedCounter({ value }: { value: number }) {
  // Simple transition effect for numbers
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    let startTime: number;
    let animationFrameId: number;
    const duration = 1000;

    const startValue = display;
    const distance = value - startValue;

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = timestamp - startTime;
      
      if (progress < duration) {
        setDisplay(Math.round(startValue + (distance * (progress / duration))));
        animationFrameId = requestAnimationFrame(animate);
      } else {
        setDisplay(value);
      }
    };
    
    animationFrameId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrameId);
  }, [value]);

  return <span>{display}</span>;
}

export function StatCards({ items, lowStockItems }: StatCardsProps) {
  const totalStock = items.reduce((acc, item) => acc + item.stock, 0);

  const cards = [
    {
      title: 'Total Items',
      value: items.length,
      icon: PackageSearch,
      color: 'text-blue-600',
      bg: 'bg-blue-100',
    },
    {
      title: 'Total Stock Units',
      value: totalStock,
      icon: Boxes,
      color: 'text-emerald-600',
      bg: 'bg-emerald-100',
    },
    {
      title: 'Low Stock Alerts',
      value: lowStockItems.length,
      icon: AlertTriangle,
      color: 'text-rose-600',
      bg: 'bg-rose-100',
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
      {cards.map((card, i) => {
        const Icon = card.icon;
        return (
          <motion.div
            key={card.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1, duration: 0.5 }}
            className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm relative overflow-hidden group hover:shadow-md transition-shadow"
          >
            <div className={`absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity transform group-hover:scale-110 duration-500`}>
              <Icon className="w-24 h-24" />
            </div>
            <div className="flex items-center gap-4 relative z-10">
              <div className={`p-4 rounded-xl ${card.bg} ${card.color}`}>
                <Icon className="w-6 h-6" />
              </div>
              <div>
                <p className="text-sm font-medium text-slate-500 mb-1">{card.title}</p>
                <h3 className="text-3xl font-bold text-slate-800 tracking-tight">
                  <AnimatedCounter value={card.value} />
                </h3>
              </div>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
