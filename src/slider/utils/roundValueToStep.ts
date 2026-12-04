export function getDecimalPrecision(num: number): number {
  if (num === 0) {
    return 0
  }

  if (Math.abs(num) < 1) {
    const parts = num.toExponential().split('e-')
    const mantissaDecimalPart = parts[0]?.split('.')[1]
    return (
      (mantissaDecimalPart ? mantissaDecimalPart.length : 0) + Number.parseInt(parts[1] ?? '0', 10)
    )
  }

  const decimalPart = num.toString().split('.')[1]
  return decimalPart ? decimalPart.length : 0
}

export function roundValueToStep(value: number, step: number, min: number): number {
  const nearest = Math.round((value - min) / step) * step + min
  return Number(nearest.toFixed(Math.max(getDecimalPrecision(step), getDecimalPrecision(min))))
}
