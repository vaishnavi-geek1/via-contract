export const dateComparator = (
  filterLocalDateAtMidnight: any,
  cellValue: any
) => {
  const dateAsString = cellValue;

  if (dateAsString == null) {
    return 0;
  }
  const months = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];

  const dateParts = dateAsString.split(" ");
  const year = Number(dateParts[2]);
  const month = months.indexOf(dateParts[0]);
  const day = Number(dateParts[1].slice(0, -1));

  const cellDate = new Date(year, month, day);

  if (cellDate < filterLocalDateAtMidnight) {
    return -1;
  } else if (cellDate > filterLocalDateAtMidnight) {
    return 1;
  }
  return 0;
};
