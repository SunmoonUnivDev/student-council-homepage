/** 한국 날짜 (2027-06-30) */
export const day = (date: Date | string) => new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Seoul' }).format(new Date(date));

/** 2027.06.30 */
export const dots = (date: Date | string, separator = '.') => day(date).replaceAll('-', separator);

/** 그날이 지났는지. 당일은 지나지 않은 것으로 본다. */
export const isPast = (date: Date | string) => day(date) < day(new Date());
