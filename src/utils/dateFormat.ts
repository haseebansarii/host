
export const formatAustralianDate = (date: Date | string) => {
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  const day = dateObj.getDate();
  const suffix = day === 1 || day === 21 || day === 31 ? 'st' : 
                 day === 2 || day === 22 ? 'nd' : 
                 day === 3 || day === 23 ? 'rd' : 'th';
  
  return dateObj.toLocaleDateString('en-AU', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  }).replace(/(\d+)/, `$1${suffix}`);
};

export const formatDateAustralian = (dateString: string) => {
  const date = new Date(dateString);
  const day = date.getDate();
  const suffix = day === 1 || day === 21 || day === 31 ? 'st' : 
                 day === 2 || day === 22 ? 'nd' : 
                 day === 3 || day === 23 ? 'rd' : 'th';
  const month = date.toLocaleString('en-AU', { month: 'long' });
  const year = date.getFullYear();
  return `${day}${suffix} ${month}, ${year}`;
};
