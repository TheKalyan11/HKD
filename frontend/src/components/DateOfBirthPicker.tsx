"use client";

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Calendar as CalendarIcon, ChevronLeft, ChevronRight, X } from 'lucide-react';
import {
  addMonths,
  eachDayOfInterval,
  endOfMonth,
  endOfWeek,
  format,
  isAfter,
  isSameDay,
  isSameMonth,
  startOfDay,
  startOfMonth,
  startOfWeek,
  subMonths,
} from 'date-fns';

interface DateOfBirthPickerProps {
  id?: string;
  name?: string;
  required?: boolean;
  value?: string;
  onChange?: (isoDate: string) => void;
}

const MONTHS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

const WEEKDAYS = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];

export default function DateOfBirthPicker({
  id = 'dob-picker',
  name = 'dateOfBirth',
  required = true,
  value,
  onChange,
}: DateOfBirthPickerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const today = useMemo(() => startOfDay(new Date()), []);
  const currentYear = today.getFullYear();

  const [internalDate, setInternalDate] = useState<Date | null>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [viewDate, setViewDate] = useState<Date>(() => new Date(currentYear - 22, 0, 1));

  const selectedDate = useMemo(() => {
    if (value) {
      const parsed = new Date(`${value}T00:00:00`);
      return Number.isNaN(parsed.getTime()) ? null : parsed;
    }
    return internalDate;
  }, [value, internalDate]);

  useEffect(() => {
    if (selectedDate) {
      setViewDate(startOfMonth(selectedDate));
    }
  }, [selectedDate]);

  useEffect(() => {
    if (!isOpen) return;

    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  const years = useMemo(() => {
    const list: number[] = [];
    for (let y = currentYear; y >= 1935; y -= 1) {
      list.push(y);
    }
    return list;
  }, [currentYear]);

  const calendarDays = useMemo(() => {
    const monthStart = startOfMonth(viewDate);
    const monthEnd = endOfMonth(viewDate);
    const gridStart = startOfWeek(monthStart);
    const gridEnd = endOfWeek(monthEnd);
    return eachDayOfInterval({ start: gridStart, end: gridEnd });
  }, [viewDate]);

  const handleSelectDay = (day: Date) => {
    if (isAfter(day, today)) return;
    setInternalDate(day);
    onChange?.(format(day, 'yyyy-MM-dd'));
    setIsOpen(false);
  };

  const handleClear = (e: React.MouseEvent) => {
    e.stopPropagation();
    setInternalDate(null);
    onChange?.('');
  };

  const displayValue = selectedDate ? format(selectedDate, 'dd MMM yyyy') : '';

  return (
    <div ref={containerRef} className="relative w-full">
      {/* Hidden ISO value for native/server form submission */}
      <input
        type="hidden"
        name={name}
        value={selectedDate ? format(selectedDate, 'yyyy-MM-dd') : ''}
      />

      {/* Visible interactive input */}
      <div className="relative flex items-center">
        <input
          id={id}
          type="text"
          required={required}
          value={displayValue}
          placeholder="Select Date of Birth"
          inputMode="none"
          autoComplete="off"
          onChange={() => {}}
          onClick={() => setIsOpen((prev) => !prev)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              setIsOpen((prev) => !prev);
            } else if (e.key !== 'Tab' && e.key !== 'Escape') {
              e.preventDefault();
            }
          }}
          aria-haspopup="dialog"
          className="w-full border border-gray-300 rounded-lg pl-4 pr-16 py-3 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition-all bg-gray-50 hover:bg-white text-gray-700 placeholder:text-gray-400 cursor-pointer caret-transparent"
        />

        {selectedDate && (
          <button
            type="button"
            onClick={handleClear}
            aria-label="Clear date of birth"
            className="absolute right-10 p-1 text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        )}

        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-label="Toggle calendar"
          aria-haspopup="dialog"
          aria-expanded={isOpen}
          className="absolute right-2.5 p-1.5 rounded-md text-[#072149] hover:text-orange-600 hover:bg-orange-50 transition-colors"
        >
          <CalendarIcon className="w-5 h-5" />
        </button>
      </div>

      {/* Calendar Popover */}
      {isOpen && (
        <div
          role="dialog"
          aria-label="Choose Date of Birth"
          className="absolute left-0 right-0 sm:right-auto sm:w-[320px] mt-2 z-50 rounded-2xl bg-white border border-[#eae4d5] shadow-2xl p-4 font-sans"
        >
          {/* Header: Prev / Month & Year dropdowns / Next */}
          <div className="flex items-center justify-between gap-1.5 mb-3">
            <button
              type="button"
              onClick={() => setViewDate((prev) => subMonths(prev, 1))}
              aria-label="Previous month"
              className="p-1.5 rounded-lg border border-gray-200 text-[#072149] hover:bg-[#faf8f5] transition-colors shrink-0"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-1.5 flex-1 justify-center">
              <select
                aria-label="Month"
                value={viewDate.getMonth()}
                onChange={(e) =>
                  setViewDate(new Date(viewDate.getFullYear(), Number(e.target.value), 1))
                }
                className="text-xs sm:text-sm font-semibold text-[#072149] bg-[#faf8f5] border border-gray-200 rounded-lg px-2 py-1.5 outline-none focus:border-orange-500 cursor-pointer"
              >
                {MONTHS.map((m, idx) => (
                  <option key={m} value={idx}>
                    {m}
                  </option>
                ))}
              </select>

              <select
                aria-label="Year"
                value={viewDate.getFullYear()}
                onChange={(e) =>
                  setViewDate(new Date(Number(e.target.value), viewDate.getMonth(), 1))
                }
                className="text-xs sm:text-sm font-semibold text-[#072149] bg-[#faf8f5] border border-gray-200 rounded-lg px-2 py-1.5 outline-none focus:border-orange-500 cursor-pointer"
              >
                {years.map((y) => (
                  <option key={y} value={y}>
                    {y}
                  </option>
                ))}
              </select>
            </div>

            <button
              type="button"
              onClick={() => setViewDate((prev) => addMonths(prev, 1))}
              disabled={
                viewDate.getFullYear() === currentYear &&
                viewDate.getMonth() >= today.getMonth()
              }
              aria-label="Next month"
              className="p-1.5 rounded-lg border border-gray-200 text-[#072149] hover:bg-[#faf8f5] disabled:opacity-40 disabled:cursor-not-allowed transition-colors shrink-0"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {/* Weekday Headers */}
          <div className="grid grid-cols-7 gap-1 mb-1.5">
            {WEEKDAYS.map((day) => (
              <div
                key={day}
                className="text-center text-[11px] font-bold uppercase tracking-wider text-gray-400 py-1"
              >
                {day}
              </div>
            ))}
          </div>

          {/* Day Grid */}
          <div className="grid grid-cols-7 gap-1">
            {calendarDays.map((day) => {
              const inCurrentMonth = isSameMonth(day, viewDate);
              const isDisabled = isAfter(day, today);
              const isSelected = selectedDate ? isSameDay(day, selectedDate) : false;
              const isToday = isSameDay(day, today);

              return (
                <button
                  key={day.toISOString()}
                  type="button"
                  disabled={isDisabled}
                  onClick={() => handleSelectDay(day)}
                  className={[
                    'h-9 w-full rounded-lg text-xs sm:text-sm font-medium transition-all flex items-center justify-center',
                    isSelected
                      ? 'bg-[#072149] text-white font-bold shadow-sm'
                      : isDisabled
                      ? 'text-gray-300 cursor-not-allowed'
                      : inCurrentMonth
                      ? 'text-gray-700 hover:bg-orange-50 hover:text-orange-600'
                      : 'text-gray-400 hover:bg-gray-100',
                    !isSelected && isToday ? 'ring-1 ring-[#d4af37]' : '',
                  ]
                    .filter(Boolean)
                    .join(' ')}
                >
                  {format(day, 'd')}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
