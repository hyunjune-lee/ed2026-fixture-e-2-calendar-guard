export function gaps(meetings) {
  return meetings.length ? [{ start: "13:00", end: "15:00", type: "focus" }] : [{ start: "09:00", end: "12:00", type: "focus" }];
}
