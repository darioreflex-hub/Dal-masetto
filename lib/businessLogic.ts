import { Settings } from "@/types";
import { toZonedTime } from "date-fns-tz";

type Schedule = {
    [key: string]: { open: string; close: string };
};

export function isStoreOpen(settings: Settings): boolean {
    if (settings.is_open_override === true) return true;
    if (settings.is_open_override === false) return false;

    try {
        const schedule = JSON.parse(settings.opening_hours_json) as Schedule;
        const now = new Date();
        // Assuming Argentina time zone
        const timeZone = "America/Argentina/Buenos_Aires";
        const zonedDate = toZonedTime(now, timeZone);

        const dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
        const currentDayName = dayNames[zonedDate.getDay()];

        // Check current day's schedule
        const todaySchedule = schedule[currentDayName];

        if (!todaySchedule) return false; // Closed today

        const currentTimeStr = zonedDate.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" }); // HH:MM

        const [openHour, openMinute] = todaySchedule.open.split(":").map(Number);
        const [closeHour, closeMinute] = todaySchedule.close.split(":").map(Number);
        const [currentHour, currentMinute] = currentTimeStr.split(":").map(Number);

        const currentMinutes = currentHour * 60 + currentMinute;
        const openMinutes = openHour * 60 + openMinute;
        let closeMinutes = closeHour * 60 + closeMinute;

        // Handle closing after midnight (e.g., 00:30 is next day)
        // If close time is smaller than open time, it means it closes the NEXT day.
        if (closeMinutes < openMinutes) {
            // Logic: 
            // If we are currently BEFORE the close time (e.g. 00:15 < 00:30), we are technically in the "previous day's shift".
            // BUT, this function checks "Is it open NOW based on TODAY'S schedule?".
            // If today is Sunday 00:05, and Sunday hours are 18:00-23:30. Then it is NOT open based on Sunday's schedule.
            // But it might be open based on Saturday's schedule (which was 18:00 - 00:30).

            // So we need to check:
            // 1. Is it open based on Today's schedule?
            //    If today is Sat (18:00 - 00:30):
            //       If current is 20:00 -> Open.
            //       If current is 00:10 -> This is tricky. 00:10 on Saturday? No, 00:10 is usually Sunday morning.

            // Let's rely on standard JS Date logic.
            // Actually simpler approach:
            // If now is 00:05 on Sunday.
            // Check Yesterday (Saturday). Did it close after midnight?
            // Sat close: 00:30.
            // Is 00:05 < 00:30? Yes. So it is open (continuation of Saturday).

            // So check previous day match first.
            const prevDate = new Date(zonedDate);
            prevDate.setDate(prevDate.getDate() - 1);
            const prevDayName = dayNames[prevDate.getDay()];
            const prevSchedule = schedule[prevDayName];

            if (prevSchedule) {
                const [pOpen, pClose] = [prevSchedule.open, prevSchedule.close];
                const [pCloseH, pCloseM] = pClose.split(":").map(Number);
                const [pOpenH, pOpenM] = pOpen.split(":").map(Number);

                // If previous day closes past midnight (close < open)
                if ((pCloseH * 60 + pCloseM) < (pOpenH * 60 + pOpenM)) {
                    // We are in the early morning of Day X.
                    // Check if current time < pClose
                    if (currentMinutes < (pCloseH * 60 + pCloseM)) {
                        return true;
                    }
                }
            }

            // Check strict today
            // If today closes past midnight, we treat closeMinutes as +24h for comparison if strictly looking at "Start of shift"
            // If today closes NORMAL (23:30), just check range.

            closeMinutes = (closeMinutes < openMinutes) ? closeMinutes + (24 * 60) : closeMinutes;

            return currentMinutes >= openMinutes && currentMinutes < closeMinutes;

        } else {
            // Standard hours (e.g. 10:00 - 18:00)
            return currentMinutes >= openMinutes && currentMinutes < closeMinutes;
        }

    } catch (e) {
        console.error("Error parsing opening hours", e);
        return true; // Fail open
    }
}
