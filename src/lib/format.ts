export const formatBdt = (value: number): string =>
  `৳${new Intl.NumberFormat('en-BD', { maximumFractionDigits: 0 }).format(value)}`;

export const formatBdtLong = (value: number): string =>
  `${new Intl.NumberFormat('en-BD', { maximumFractionDigits: 0 }).format(value)} BDT`;

export const formatDate = (value: Date = new Date()): string =>
  new Intl.DateTimeFormat('en-BD', {
    dateStyle: 'medium',
    timeStyle: 'short',
    timeZone: 'Asia/Dhaka',
  }).format(value);
