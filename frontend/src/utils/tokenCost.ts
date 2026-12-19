/**
 * Token/Credit deduction rates for multi-estimate comparisons:
 * - 2 compare ->  3 tokens decrease
 * - 3 compare ->  6 tokens decrease
 * - 4 compare -> 12 tokens decrease
 * - 5 compare -> 16 tokens decrease
 * - 6 compare -> 24 tokens decrease
 */
export const getComparisonTokenCost = (fileCount: number): number => {
  switch (fileCount) {
    case 2:
      return 3
    case 3:
      return 6
    case 4:
      return 12
    case 5:
      return 16
    case 6:
      return 24
    default:
      if (fileCount <= 1) return 0
      if (fileCount > 6) return fileCount * 4
      return 3
  }
}
