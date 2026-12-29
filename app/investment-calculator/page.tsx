import type { Metadata } from "next";
import { getT } from "@/lib/i18n";
import InvestmentCalculator from "@/components/InvestmentCalculator";

export const metadata: Metadata = {
  title: "Property Investment Calculator",
  description: "Calculate property purchase costs, booking payments, loan EMI, rental yield, estimated returns and compare property investments with meSothing.",
  alternates: { canonical: "/investment-calculator" },
};

export default async function InvestmentCalculatorPage() {
  const { hi } = await getT();
  return <InvestmentCalculator hi={hi} />;
}
