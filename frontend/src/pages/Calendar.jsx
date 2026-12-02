
import { useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  CalendarDays
} from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import "./Calendar.css";

const holidays = [
  {
    date: "2026-11-24",
    title: "Demo Government Holiday",
    type: "Government Holiday",
    translation: "demoHoliday"
  },
  {
    date: "2026-12-25",
    title: "Christmas",
    type: "Festival Holiday",
    translation: "christmas"
  },
  {
    date: "2027-01-26",
    title: "Republic Day",
    type: "Government Holiday",
    translation: "republicDay"
  },
  {
    date: "2027-03-04",
    title: "Holi",
    type: "Festival Holiday",
    translation: "holi"
  }
];

function Calendar() {
  const { language, t } = useLanguage();

  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(null);

  const today = new Date();
  const locale = language === "hi" ? "hi-IN" : "en-US";

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const firstDay = new Date(year, month, 1).getDay();
  const totalDays = new Date(year, month + 1, 0).getDate();

  const monthName = currentDate.toLocaleString(locale, {
    month: "long"
  });

  const liveDate = today.toLocaleDateString(locale, {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric"
  });

  const isToday = (day) =>
    today.getDate() === day &&
    today.getMonth() === month &&
    today.getFullYear() === year;

  const changeMonth = (value) => {
    setCurrentDate(new Date(year, month + value, 1));
    setSelectedDate(null);
  };

  const getDateHolidays = (day) => {
    const date = `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;

    return holidays.filter((holiday) => holiday.date === date);
  };

  const selectedHolidays = selectedDate
    ? getDateHolidays(selectedDate)
    : [];

  const weekdays = [
    t("sunday"),
    t("monday"),
    t("tuesday"),
    t("wednesday"),
    t("thursday"),
    t("friday"),
    t("saturday")
  ];

  return (
    <main className="calendar-page">

      {/* PAGE HEADING */}
      <section className="calendar-heading">
        <span>{t("schoolHolidaysFestivals")}</span>

        <h1>
          {t("school")} <strong>{t("calendarTitle")}</strong>
        </h1>

        <p>{t("calendarDescription")}</p>

        {/* LIVE DATE */}
        <div className="live-date">
          <CalendarDays size={21} />

          <div>
            <small>{t("todaysDate")}</small>
            <h3>{liveDate}</h3>
          </div>

          <span className="live-dot"></span>
        </div>
      </section>

      {/* CALENDAR */}
      <section className="calendar-layout">
        <div className="calendar-box">

          <div className="calendar-top">
            <div>
              <span>{t("holidayCalendar")}</span>
              <h2>{monthName} {year}</h2>
            </div>

            <div className="calendar-controls">
              <button
                onClick={() => changeMonth(-1)}
                aria-label={t("previousMonth")}
              >
                <ChevronLeft />
              </button>

              <button
                onClick={() => changeMonth(1)}
                aria-label={t("nextMonth")}
              >
                <ChevronRight />
              </button>
            </div>
          </div>

          <div className="calendar-grid">

            {weekdays.map((day, index) => (
              <div className="calendar-weekday" key={index}>
                {day}
              </div>
            ))}

            {Array.from({ length: firstDay }).map((_, index) => (
              <div className="calendar-empty" key={index} />
            ))}

            {Array.from(
              { length: totalDays },
              (_, index) => index + 1
            ).map(day => {
              const dayHolidays = getDateHolidays(day);

              const holidayClass =
                dayHolidays[0]?.type === "Government Holiday"
                  ? "government-day"
                  : dayHolidays[0]?.type === "Festival Holiday"
                  ? "festival-day"
                  : "";

              return (
                <button
                  key={day}
                  className={`calendar-day ${
                    selectedDate === day ? "selected" : ""
                  } ${isToday(day) ? "today" : ""} ${holidayClass}`}
                  onClick={() => setSelectedDate(day)}
                >
                  <span>
                    {language === "hi"
                      ? day.toLocaleString("hi-IN")
                      : day}
                  </span>

                  {dayHolidays.length > 0 && (
                    <i className={
                      dayHolidays[0].type === "Government Holiday"
                        ? "government-dot"
                        : "festival-dot"
                    } />
                  )}
                </button>
              );
            })}

          </div>

          {/* LEGEND */}
          <div className="calendar-legend">
            <span>
              <i className="government-legend" />
              {t("governmentHoliday")}
            </span>

            <span>
              <i className="festival-legend" />
              {t("festivalHoliday")}
            </span>

            <span>
              <i className="today-legend" />
              {t("todaysDate")}
            </span>
          </div>

          {/* SELECTED HOLIDAY */}
          {selectedDate && (
            <div className="selected-events">
              <h3>
                {t("holidaysOn")} {selectedDate} {monthName}
              </h3>

              {selectedHolidays.length > 0 ? (
                selectedHolidays.map(holiday => (
                  <p key={holiday.title}>
                    <CalendarDays size={18} />
                    <strong>{t(holiday.translation)}</strong>
                    <span>
                      — {holiday.type === "Government Holiday"
                        ? t("governmentHoliday")
                        : t("festivalHoliday")}
                    </span>
                  </p>
                ))
              ) : (
                <p>{t("noHoliday")}</p>
              )}
            </div>
          )}

        </div>
      </section>
    </main>
  );
}

export default Calendar;
