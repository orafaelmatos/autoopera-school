import { type FC, type ReactNode } from "react";

interface CardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: ReactNode;
}

export const Widget: FC<CardProps> = ({ title, value, subtitle, icon }) => (
  <div className="apple-card flex flex-col justify-between h-32">
    <div className="flex justify-between items-start">
      <div className="p-2 bg-zinc-800 rounded-lg text-blue-500">
        {icon}
      </div>
      <p className="text-zinc-500 text-xs font-bold uppercase tracking-widest">{title}</p>
    </div>
    <div className="mt-2">
      <h3 className="text-2xl font-bold tracking-tight">{value}</h3>
      {subtitle && <p className="text-xs text-zinc-500 mt-1">{subtitle}</p>}
    </div>
  </div>
);

export const ProgressWidget = ({ title, value, percentage }: { title: string, value: string, percentage: number }) => (
  <div className="apple-card h-32 flex flex-col justify-between">
    <div className="flex justify-between">
      <p className="text-zinc-500 text-xs font-bold uppercase tracking-widest">{title}</p>
      <span className="text-sm font-bold text-emerald-400">{percentage}%</span>
    </div>
    <div className="mt-2">
      <h3 className="text-2xl font-bold tracking-tight">{value}</h3>
      <div className="h-1.5 w-full bg-zinc-800 rounded-full mt-3 overflow-hidden">
        <div 
          className="h-full bg-emerald-500 transition-all duration-1000" 
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  </div>
);
