const formatDate = (date) => {
  if (!date) return "N/A";

  const formatDate = new Date(date);

  if (isNaN(formatDate.getTime())) {
    return "N/A";
  }

  return formatDate.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

export default formatDate;
