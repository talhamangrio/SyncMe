"use client";

import { useState } from "react";
import {
  Mail,
  CalendarDays,
  CalendarClock,
  TriangleAlert,
  Check,
} from "lucide-react";

const examples = [
  {
    icon: Mail,
    label: "Gmail",
    title: "Find the dates buried in your inbox.",
    copy: "Pick out exam times, Neptun notices and appointments from the last 30 days of email. Gmail access is read-only.",
    tasks: [
      ["Anatomy exam", "09:00", "Room 204 · Faculty of Medicine"],
      [
        "Residence permit renewal",
        "15:30",
        "Bring your passport and address card",
      ],
    ],
  },
  {
    icon: CalendarDays,
    label: "Moodle",
    title: "Keep coursework on the same calendar.",
    copy: "Paste your private Moodle calendar link once. Quizzes and assignments appear alongside dates from your email.",
    tasks: [
      ["Biochemistry quiz", "10:00", "Complete the quiz on Moodle"],
      ["Lab report", "23:59", "Upload your report before midnight"],
    ],
  },
  {
    icon: TriangleAlert,
    label: "Conflicts",
    title: "See busy days before they arrive.",
    copy: "When two deadlines fall on the same day, SyncMe groups them together so you can plan ahead.",
    tasks: [
      ["Clinical appointment", "11:00", "University clinic · Building B"],
      ["Statistics midterm", "11:30", "Lecture hall 3"],
    ],
  },
];

export function Benefits() {
  const [index, select] = useState(0);
  const [done, setDone] = useState<string[]>([]);
  const example = examples[index];
  return (
    <section id="features" className="examples">
      <div>
        <div className="choices">
          {examples.map(({ icon: Icon, label }, i) => (
            <button
              key={label}
              aria-pressed={i === index}
              onClick={() => select(i)}
            >
              <Icon size={16} />
              {label}
            </button>
          ))}
        </div>
        <h2 className="heading-2 mt-7">{example.title}</h2>
        <p className="mt-5 leading-7 text-ink-2">{example.copy}</p>
      </div>
      <div className="sample">
        <h3>
          <CalendarClock size={20} /> Today&apos;s schedule{" "}
          <small>Example</small>
        </h3>
        {index === 2 && (
          <p className="mt-4 text-sm text-status-warn">
            Two events just 30 minutes apart
          </p>
        )}
        {example.tasks.map(([name, time, detail]) => {
          const checked = done.includes(name);
          return (
            <button
              key={name}
              aria-pressed={checked}
              onClick={() =>
                setDone(
                  checked
                    ? done.filter((item) => item !== name)
                    : [...done, name],
                )
              }
            >
              <span>{checked && <Check size={15} />}</span>
              <strong>
                {name}
                <small>{detail}</small>
              </strong>
              <time>{time}</time>
            </button>
          );
        })}
      </div>
    </section>
  );
}
