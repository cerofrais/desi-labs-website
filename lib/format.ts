import { site } from "@/config/site";

export function money(amount: number): string {
  return `${site.currency}${amount.toLocaleString("en-IN")}`;
}
