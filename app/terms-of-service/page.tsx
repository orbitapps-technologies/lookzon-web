import { LegalDoc, legalMeta } from "../../components/legal/LegalDoc";

export const metadata = legalMeta("terms-of-service");

export default function Terms() {
  return <LegalDoc slug="terms-of-service" />;
}
