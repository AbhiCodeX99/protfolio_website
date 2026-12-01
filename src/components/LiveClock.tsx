import React, { useEffect, useState } from 'react';
import { Clock, Calendar, Globe } from 'lucide-react';
import {
  formatLiveClockTime,
  formatLiveDate,
  formatSessionDuration,
  getTimeZoneLabel,
} from '../utils/portfolioHelpers';

export function LiveClock() {
  const [now, setNow] = useState<Date>(() => new Date());
  const [sessionSeconds, setSessionSeconds] = useState<number>(0);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setNow(new Date());
      setSessionSeconds((prev) => prev + 1);
    }, 1000);
    return () => window.clearInterval(interval);
  }, []);

  const dateText = formatLiveDate(now);
  const timeText = formatLiveClockTime(now);
  const tzLabel = getTimeZoneLabel(now);
  const sessionText = formatSessionDuration(sessionSeconds);

  return (
    <div
      data-testid="live-clock"
      aria-label="Local date, time, and session duration"
      className="inline-flex flex-wrap items-center gap-x-4 gap-y-2 rounded-2xl border border-violet-100/90 dark:border-zinc-800 bg-white/90 dark:bg-zinc-900/90 backdrop-blur-md px-4 py-2.5 text-xs text-slate-600 dark:text-slate-300 shadow-xs shadow-violet-950/2"
    >
      <span className="inline-flex items-center gap-1.5 font-medium">
        <Calendar className="w-3.5 h-3.5 text-violet-600 dark:text-violet-400" aria-hidden="true" />
        <span>{dateText}</span>
      </span>

      <span className="text-violet-200 dark:text-zinc-700" aria-hidden="true">
        ·
      </span>

      <span className="inline-flex items-center gap-1.5 font-mono tabular-nums font-semibold text-slate-900 dark:text-slate-100">
        <Clock className="w-3.5 h-3.5 text-violet-600 dark:text-violet-400" aria-hidden="true" />
        <span data-testid="live-clock-time">{timeText}</span>
      </span>

      <span className="text-violet-200 dark:text-zinc-700 hidden sm:inline" aria-hidden="true">
        ·
      </span>

      <span className="inline-flex items-center gap-1 text-slate-500 dark:text-slate-400">
        <Globe className="w-3.5 h-3.5 text-violet-500/80 dark:text-violet-400/80" aria-hidden="true" />
        <span>{tzLabel}</span>
      </span>

      <span className="text-violet-200 dark:text-zinc-700 hidden sm:inline" aria-hidden="true">
        ·
      </span>

      <span className="hidden sm:inline font-mono tabular-nums text-slate-500 dark:text-slate-400 bg-violet-50 dark:bg-zinc-800 px-2 py-0.5 rounded-md border border-violet-100 dark:border-zinc-700">
        Session {sessionText}
      </span>
    </div>
  );
}
