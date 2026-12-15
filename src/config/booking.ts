/**
 * How booking works. Opening hours and the number of rooms were confirmed by
 * the client; the other values are PLACEHOLDERS to confirm with her.
 */
export const bookingRules = {
  /** Confirmed: three treatment rooms. */
  rooms: 3,
  /** Confirmed: Monday to Saturday, 10:00 to 18:00. Sunday closed. */
  opens: "10:00",
  closes: "18:00",
  /** 0 is Sunday. */
  openDays: [1, 2, 3, 4, 5, 6],
  /** A new booking can start every this many minutes. */
  slotMinutes: 30,
  /** PLACEHOLDER: time to clean and reset a room between guests. */
  cleaningMinutes: 15,
  /** PLACEHOLDER: shortest notice for a booking. */
  minNoticeHours: 3,
  /** PLACEHOLDER: how far ahead guests can book. */
  maxAdvanceDays: 60,
  /** PLACEHOLDER: guests can cancel online until this long before. */
  cancelUntilHoursBefore: 24,
  /** PLACEHOLDER: stops one email address holding many future slots. */
  maxActivePerEmail: 5,
  /** Nigeria has no daylight saving, so a fixed offset is exact. */
  timeZone: "Africa/Lagos",
  utcOffset: "+01:00",
} as const;
