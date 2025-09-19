export const filtered = (data: Record<string, string | number>) =>
  Object.fromEntries(
    Object.entries(data).filter(
      ([, value]) => !(typeof value === "number" && value === 0)
    )
  );

export const generateColorLine = (index: number): string => {
  const hue = (index * 137.508) % 360 //TODO: золотое сечение для равномерного распределения
  return `hsl(${hue}, 70%, 50%)`
}
