import type { DashboardPeriod } from "../../../../../../state/types/overviewTypes";

export const formatNumber = (value: number): string => {
  return new Intl.NumberFormat("en-NG").format(value);
};

export const formatCurrency = (
  amount: number,
  currency: string
): string => {
  return new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency,
    maximumFractionDigits: 2,
  }).format(amount);
};

export const periods: { label: string; value: DashboardPeriod }[] = [
  { label: "7 days", value: "LAST_7_DAYS" },
  { label: "30 days", value: "LAST_30_DAYS" },
//   { label: "This month", value: "THIS_MONTH" },
];

export const formatDate = (date: string) =>
  new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "short",
    timeZone: "UTC",
  }).format(new Date(`${date}T00:00:00Z`));

export const formatDateTime = (date: string): string => {
  return new Intl.DateTimeFormat("en-NG", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(date));
};