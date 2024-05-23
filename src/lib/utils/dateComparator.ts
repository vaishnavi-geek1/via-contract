import moment from "moment";
import cookie from "../cookie";

export const dateComparator = (
  filterLocalDateAtMidnight: any,
  cellValue: any
) => {
  const { dateFormat } = cookie;
  const dateAsString = cellValue;

  if (dateAsString == null) {
    return 0;
  }

  var parsedDate = moment(dateAsString, dateFormat);

  var formattedDate = parsedDate.format("DD/MM/YYYY");

  const dateParts = formattedDate.split("/");
  const year = Number(dateParts[2]);
  const month = Number(dateParts[1]) - 1;
  const day = Number(dateParts[0]);

  const cellDate = new Date(year, month, day);

  console.log(cellDate, "cellDate");

  if (cellDate < filterLocalDateAtMidnight) {
    return -1;
  } else if (cellDate > filterLocalDateAtMidnight) {
    return 1;
  }
  return 0;
};
