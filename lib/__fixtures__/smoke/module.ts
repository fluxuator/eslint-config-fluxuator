export interface Fare {
  amount: number
  currency: string
}

export const formatFare = (fare: Fare): string => `${fare.amount.toFixed(2)} ${fare.currency}`
