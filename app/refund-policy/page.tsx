import { LegalDoc, legalMeta } from "../../components/legal/LegalDoc";

export const metadata = legalMeta("refund-policy");

export default function Refund() {
  return <LegalDoc slug="refund-policy" />;
}
