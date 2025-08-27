export const calcDaysBetween = (d1: Date, d2: Date) => {
    let t2 = d2.getTime();
    let t1 = d1.getTime();

    return Math.floor((t2 - t1) / (24 * 3600 * 1000));
};

export const calcHoursBetween = (d1: Date, d2: Date) => {
    let t2 = d2.getTime();
    let t1 = d1.getTime();

    return Math.floor(((t2 - t1) / (3600 * 1000)) % 24);
};

export const calcMinutesBetween = (d1: Date, d2: Date) => {
    let t2 = d2.getTime();
    let t1 = d1.getTime();

    return Math.floor(((t2 - t1) / (60 * 1000)) % 60);
};

export const calcSecondsBetween = (d1: Date, d2: Date) => {
    let t2 = d2.getTime();
    let t1 = d1.getTime();

    return Math.floor(((t2 - t1) / 1000) % 60);
};

export const formatDate = (date: Date) => {
    const day = String(date.getDate()).padStart(2, "0");
    const month = String(date.getMonth() + 1).padStart(2, "0"); // January is 0!
    const year = String(date.getFullYear()).slice(-2); // Get last two digits of the year

    return day + "." + month + "." + year;
};

export const formatStrapiDateTime = (date: string) => {
    const d = new Date(date);
    const day = String(d.getDate()).padStart(2, "0");
    const month = String(d.getMonth() + 1).padStart(2, "0"); // January is 0!
    const year = String(d.getFullYear()).slice(-2); // Get last two digits of the year
    const hours = String(d.getHours()).padStart(2, "0");
    const minutes = String(d.getMinutes()).padStart(2, "0");

    return day + "." + month + "." + year + " " + hours + ":" + minutes;
};

export const formatStrapiDateTimeWithToday = (date: string) => {
    const today = new Date();

    // Calculate yesterday's date
    const yesterday = new Date(today);
    yesterday.setDate(today.getDate() - 1);

    const dDate = new Date(date);

    const hours = String(dDate.getHours()).padStart(2, "0");
    const minutes = String(dDate.getMinutes()).padStart(2, "0");

    // Check if the date is today
    if (
        today.getDate() === dDate.getDate() &&
        today.getMonth() === dDate.getMonth() &&
        today.getFullYear() === dDate.getFullYear()
    ) {
        return "Today " + hours + ":" + minutes;
    }

    // Check if the date is yesterday
    if (
        yesterday.getDate() === dDate.getDate() &&
        yesterday.getMonth() === dDate.getMonth() &&
        yesterday.getFullYear() === dDate.getFullYear()
    ) {
        return "Yesterday " + hours + ":" + minutes;
    }

    const day = String(dDate.getDate()).padStart(2, "0");
    const month = String(dDate.getMonth() + 1).padStart(2, "0"); // January is 0!
    const year = String(dDate.getFullYear()).slice(-2); // Get last two digits of the year

    return day + "." + month + "." + year + " " + hours + ":" + minutes;
};

export const formatStrapiDate = (date: string) => {
    const d = new Date(date);
    const day = String(d.getDate()).padStart(2, "0");
    const month = String(d.getMonth() + 1).padStart(2, "0"); // January is 0!
    const year = String(d.getFullYear()).slice(-2); // Get last two digits of the year

    return day + "." + month + "." + year;
};

export const getCurrentTime = () => {
    const d = new Date();
    const hours = String(d.getHours()).padStart(2, "0");
    const minutes = String(d.getMinutes()).padStart(2, "0");
    const seconds = String(d.getSeconds()).padStart(2, "0");

    return hours + ":" + minutes;
};
