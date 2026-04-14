export const transformChartData = (data) => {
  if (!data || !data.labels) return [];

  return data.labels.map((label, index) => ({
    name: label,
    value: data.values[index],
  }));
};