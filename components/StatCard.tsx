
import React from 'react';

interface StatCardProps {
  label: string;
  value: string | number;
  trend?: number;
  isCurrency?: boolean;
}

const StatCard: React.FC<StatCardProps> = ({ label, value, trend, isCurrency }) => {
  const isPositive = trend && trend > 0;
  
  return (
    <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
      <p className="text-sm font-medium text-slate-500 mb-1">{label}</p>
      <div className="flex items-baseline gap-2">
        <h3 className="text-xl font-bold text-slate-900">
          {isCurrency ? `R$ ${Number(value).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}` : value}
        </h3>
        {trend !== undefined && (
          <span className={`text-xs font-semibold px-1.5 py-0.5 rounded ${
            isPositive ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-100 text-rose-700'
          }`}>
            {isPositive ? '+' : ''}{trend.toFixed(2)}%
          </span>
        )}
      </div>
    </div>
  );
};

export default StatCard;
