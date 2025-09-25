import { useState, useEffect } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { format, startOfMonth, endOfMonth, eachDayOfInterval, isSameMonth, isToday, isBefore, startOfToday } from 'date-fns'
import { de } from 'date-fns/locale'

const Calendar = ({ onDateSelect, bookedDates = [] }) => {
  const [currentMonth, setCurrentMonth] = useState(new Date())
  const [selectedDate, setSelectedDate] = useState(null)
  
  const monthStart = startOfMonth(currentMonth)
  const monthEnd = endOfMonth(currentMonth)
  const days = eachDayOfInterval({ start: monthStart, end: monthEnd })
  
  // Get the first day of the week for the month
  const startDayOfWeek = monthStart.getDay()
  const emptyDays = Array(startDayOfWeek === 0 ? 6 : startDayOfWeek - 1).fill(null)
  
  const handleDateClick = (date) => {
    if (isBefore(date, startOfToday())) return
    if (bookedDates.some(bookedDate => 
      format(new Date(bookedDate), 'yyyy-MM-dd') === format(date, 'yyyy-MM-dd')
    )) return
    
    setSelectedDate(date)
    onDateSelect(date)
  }
  
  const nextMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1))
  }
  
  const prevMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1))
  }
  
  const isDateBooked = (date) => {
    return bookedDates.some(bookedDate => 
      format(new Date(bookedDate), 'yyyy-MM-dd') === format(date, 'yyyy-MM-dd')
    )
  }
  
  const isDatePast = (date) => {
    return isBefore(date, startOfToday())
  }
  
  return (
    <div className="bg-bg-secondary rounded-2xl p-6">
      {/* Calendar Header */}
      <div className="flex items-center justify-between mb-6">
        <button 
          onClick={prevMonth}
          className="p-2 rounded-lg bg-bg-primary hover:bg-accent-purple hover:text-text-heading transition-colors"
        >
          <ChevronLeft size={20} />
        </button>
        
        <h3 className="text-xl font-semibold text-accent-purple">
          {format(currentMonth, 'MMMM yyyy', { locale: de })}
        </h3>
        
        <button 
          onClick={nextMonth}
          className="p-2 rounded-lg bg-bg-primary hover:bg-accent-purple hover:text-text-heading transition-colors"
        >
          <ChevronRight size={20} />
        </button>
      </div>
      
      {/* Weekday Headers */}
      <div className="grid grid-cols-7 gap-2 mb-2">
        {['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So'].map(day => (
          <div key={day} className="text-center text-sm text-gray-400 font-medium py-2">
            {day}
          </div>
        ))}
      </div>
      
      {/* Calendar Days */}
      <div className="grid grid-cols-7 gap-2">
        {/* Empty cells for alignment */}
        {emptyDays.map((_, index) => (
          <div key={`empty-${index}`} />
        ))}
        
        {/* Actual days */}
        {days.map(day => {
          const isBooked = isDateBooked(day)
          const isPast = isDatePast(day)
          const isSelected = selectedDate && format(day, 'yyyy-MM-dd') === format(selectedDate, 'yyyy-MM-dd')
          const isTodayDate = isToday(day)
          
          return (
            <button
              key={day.toString()}
              onClick={() => handleDateClick(day)}
              disabled={isBooked || isPast}
              className={`
                aspect-square rounded-lg flex items-center justify-center text-sm font-medium
                transition-all duration-200
                ${isBooked ? 'bg-red-900/30 text-red-400 cursor-not-allowed' : ''}
                ${isPast ? 'bg-gray-800 text-gray-600 cursor-not-allowed' : ''}
                ${!isBooked && !isPast ? 'bg-bg-primary hover:bg-accent-purple hover:text-text-heading' : ''}
                ${isSelected ? 'bg-accent-purple text-text-heading ring-2 ring-accent-purple' : ''}
                ${isTodayDate ? 'ring-1 ring-accent-purple/50' : ''}
              `}
            >
              {format(day, 'd')}
            </button>
          )
        })}
      </div>
      
      {/* Legend */}
      <div className="flex flex-wrap gap-4 mt-6 text-sm">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-bg-primary rounded"></div>
          <span className="text-gray-400">Verfügbar</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-red-900/30 rounded"></div>
          <span className="text-gray-400">Gebucht</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-accent-purple rounded"></div>
          <span className="text-gray-400">Ausgewählt</span>
        </div>
      </div>
    </div>
  )
}

export default Calendar
