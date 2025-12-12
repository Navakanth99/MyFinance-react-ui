import moment from "moment";
export const addThousandSeperator = (num) => {
  if (num == null || isNaN(num)) return "";

  //Convert number to decimal to handle decimals
  const numStr = num.toString();
  const parts = numStr.split(".");

  let integerPart = parts[0];
  let fractionalPart = parts[1];

  //REgex for indina numbering system
  //It handles first three digits, then every two digits

  const lastThree = integerPart.substring(integerPart.length - 3);
  const otherNumbers = integerPart.substring(0, integerPart.length - 3);

  if (otherNumbers !== "") {
    const formattedOtherNumbers = otherNumbers.replace(
      /\B(?=(\d{2})+(?!\d))/g,
      ""
    );
    integerPart = formattedOtherNumbers + "," + lastThree;
  } else {
    integerPart = lastThree;
  }

  return fractionalPart ? `${integerPart}.${fractionalPart}` : integerPart;
};
export const prepareIncomeLineChartData = (transactions) => {
  const grouped = {};

  transactions.forEach((tx) => {
    const date = moment(tx.createdAt).format("YYYY-MM-DD");

    if (!grouped[date]) {
      grouped[date] = {
        date,
        totalAmount: 0,
        items: [],
        month: moment(tx.createdAt).format("Do MMMM"), // "18th November"
      };
    }

    grouped[date].totalAmount += tx.amount || 0;
    grouped[date].items.push(tx);
  });

  // Convert grouped object → array & sort by date
  return Object.values(grouped).sort(
    (a, b) => new Date(a.date) - new Date(b.date)
  );
};
export const prepareExpenseLineChartData = (transactions) => {
  const grouped = {};

  transactions.forEach((tx) => {
    const date = moment(tx.createdAt).format("YYYY-MM-DD");

    if (!grouped[date]) {
      grouped[date] = {
        date,
        totalAmount: 0,
        items: [],
        month: moment(tx.createdAt).format("Do MMMM"), // "18th November"
      };
    }

    grouped[date].totalAmount += tx.amount || 0;
    grouped[date].items.push(tx);
  });

  // Convert grouped object → array & sort by date
  return Object.values(grouped).sort(
    (a, b) => new Date(a.date) - new Date(b.date)
  );
};
