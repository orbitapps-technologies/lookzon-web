import { LegalDoc, legalMeta } from "../../components/legal/LegalDoc";

export const metadata = legalMeta("shipping-policy");

export default function Shipping() {
  return <LegalDoc slug="shipping-policy" />;
}
