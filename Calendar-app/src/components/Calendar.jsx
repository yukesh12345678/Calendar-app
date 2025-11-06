import React, { useState } from "react";
import dayjs from "dayjs";

export default function Calendar() {
  const [currentMonth, setCurrentMonth] = useState(dayjs());
  const [selectedDate, setSelectedDate] = useState(dayjs());

  const [notes, setNotes] = useState({});
  const [schedule, setSchedule] = useState({});

  const monthStart = currentMonth.startOf("month");
  const monthEnd = currentMonth.endOf("month");
  const startDate = monthStart.startOf("week");
  const endDate = monthEnd.endOf("week");

  const dates = [];
  let day = startDate;

  while (day.isBefore(endDate, "day")) {
    dates.push(day);
    day = day.add(1, "day");
  }

  const key = selectedDate.format("YYYY-MM-DD");

  const goPrev = () => setCurrentMonth(currentMonth.subtract(1, "month"));
  const goNext = () => setCurrentMonth(currentMonth.add(1, "month"));

  return (
    <div className="max-w-2xl mx-auto p-6 bg-white rounded-xl shadow space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <button className="px-3 py-1 bg-gray-100 rounded" onClick={goPrev}>
          Prev
        </button>

        <h2 className="text-xl font-semibold">
          {currentMonth.format("MMMM YYYY")}
        </h2>

        <button className="px-3 py-1 bg-gray-100 rounded" onClick={goNext}>
          Next
        </button>
      </div>

      {/* Weekdays */}
      <div className="grid grid-cols-7 text-center font-medium text-gray-600">
        {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => (
          <div key={d}>{d}</div>
        ))}
      </div>

      {/* Calendar Days */}
      <div className="grid grid-cols-7 gap-2">
        {dates.map((date) => {
          const isSelected = date.isSame(selectedDate, "day");
          const isToday = date.isSame(dayjs(), "day");
          const inMonth = date.isSame(currentMonth, "month");
          const dKey = date.format("YYYY-MM-DD");

          return (
            <button
              key={dKey}
              onClick={() => setSelectedDate(date)}
              className={`p-2 h-20 rounded relative flex flex-col justify-between
                ${isSelected ? "bg-blue-600 text-white" : "hover:bg-gray-100"}
                ${!inMonth ? "text-gray-400" : ""}
                ${!isSelected && isToday ? "border border-blue-600" : ""}
              `}
            >
              <span>{date.date()}</span>

              {/* Dot indicator for notes/interviews */}
              {(notes[dKey] ||
                (schedule[dKey] && schedule[dKey].length > 0)) &&
                !isSelected && (
                  <span className="w-2 h-2 bg-blue-500 rounded-full absolute bottom-1 left-1/2 -translate-x-1/2"></span>
                )}
            </button>
          );
        })}
      </div>

      {/* Notes & Interviews */}
      <div className="bg-gray-50 p-4 rounded-xl space-y-6">
        <h3 className="text-lg font-semibold">
          {selectedDate.format("MMMM D, YYYY")} Details
        </h3>

        {/* Notes */}
        <div>
          <label className="font-medium">Notes</label>
          <textarea
            className="w-full p-3 border rounded mt-1"
            placeholder="Write notes..."
            value={notes[key] || ""}
            onChange={(e) =>
              setNotes({
                ...notes,
                [key]: e.target.value,
              })
            }
          />
        </div>

        {/* Interview Schedule */}
        <div>
          <label className="font-medium">Interview Schedule</label>

          <AddInterviewForm
            dateKey={key}
            schedule={schedule}
            setSchedule={setSchedule}
          />

          <ul className="mt-3 space-y-2">
            {(schedule[key] || []).map((item, i) => (
              <li
                key={i}
                className="p-3 border bg-white rounded flex justify-between items-center"
              >
                <div>
                  <div className="font-medium">{item.title}</div>
                  <div className="text-sm text-gray-500">{item.time}</div>
                </div>

                <button
                  className="text-red-500"
                  onClick={() => {
                    const updated = schedule[key].filter(
                      (_, index) => index !== i
                    );
                    setSchedule({ ...schedule, [key]: updated });
                  }}
                >
                  Delete
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

function AddInterviewForm({ dateKey, schedule, setSchedule }) {
  const [title, setTitle] = useState("");
  const [time, setTime] = useState("");

  const addItem = () => {
    if (!title || !time) return;

    const newEntry = { title, time };
    const list = schedule[dateKey] || [];

    setSchedule({
      ...schedule,
      [dateKey]: [...list, newEntry],
    });

    setTitle("");
    setTime("");
  };

  return (
    <div className="p-3 border bg-white rounded space-y-2 mt-2">
      <input
        className="w-full border p-2 rounded"
        placeholder="Interview Title..."
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <input
        type="time"
        className="w-full border p-2 rounded"
        value={time}
        onChange={(e) => setTime(e.target.value)}
      />

      <button
        onClick={addItem}
        className="w-full py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
      >
        Add Interview
      </button>
    </div>
  );
}
