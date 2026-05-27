import { ganttTaskTemplates } from '../data/gantt-tasks.js';
import { writeFileSync } from 'fs';
import { resolve } from 'path';

const DEFAULT_START = '2026-06-01';

function addDays(dateStr, days) {
  const d = new Date(dateStr + 'T00:00:00Z');
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().split('T')[0];
}

function toICSDate(dateStr) {
  return dateStr.replace(/-/g, '') + 'T090000Z';
}

export function generateICS(startDate = DEFAULT_START) {
  const streamEmoji = { niw: '🟢', eb3: '🟡', status: '🟣', both: '🔵' };

  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Green Card Tracker//Daniel Quansah//EN',
    'X-WR-CALNAME:Green Card Filing Plan — Daniel Quansah',
    'X-WR-CALDESC:8-week green card filing timeline',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
  ];

  ganttTaskTemplates.forEach(t => {
    const start = addDays(startDate, t.offsetStart);
    const end = addDays(startDate, t.offsetEnd);
    const emoji = streamEmoji[t.stream] || '🔵';
    const desc = t.description
      .replace(/\\/g, '\\\\')
      .replace(/;/g, '\\;')
      .replace(/,/g, '\\,')
      .replace(/\n/g, '\\n');
    const formStr = t.forms.length ? '\\n\\nForms: ' + t.forms.join(', ') : '';

    lines.push(
      'BEGIN:VEVENT',
      `UID:${t.id}@greencard-tracker-danielquansah`,
      `DTSTART:${toICSDate(start)}`,
      `DTEND:${toICSDate(end)}`,
      `SUMMARY:${emoji} ${t.name}`,
      `DESCRIPTION:${desc}${formStr}`,
      `CATEGORIES:${t.stream.toUpperCase()}\\,WEEK-${t.week}`,
      `PRIORITY:${t.priority === 'critical' ? 1 : t.priority === 'high' ? 3 : 5}`,
      'STATUS:CONFIRMED',
      'END:VEVENT'
    );
  });

  // Standalone warning events
  const gracePeriodEnd = addDays('2026-05-01', 60);
  lines.push(
    'BEGIN:VEVENT',
    'UID:grace-period-alert@greencard-tracker-danielquansah',
    `DTSTART:${toICSDate(gracePeriodEnd)}`,
    `DTEND:${toICSDate(gracePeriodEnd)}`,
    'SUMMARY:🚨 F-1 Grace Period Expires — Must Be in Valid Status',
    'DESCRIPTION:You must be enrolled in a bridge program (language school or university research lab) before this date. Do not let F-1 status lapse.',
    'PRIORITY:1',
    'STATUS:CONFIRMED',
    'END:VEVENT'
  );

  lines.push('END:VCALENDAR');
  return lines.join('\r\n');
}

// When run directly via Node (during build)
if (import.meta.url === new URL(import.meta.url).href) {
  const ics = generateICS();
  const outPath = resolve(process.cwd(), 'public/visa-calendar.ics');
  writeFileSync(outPath, ics, 'utf8');
  console.log('✓ Generated public/visa-calendar.ics');
}
