import { RegionalHome, regionalMetadata } from "@/components/regional/regional-home"

export const metadata = regionalMetadata("anz")

export default function AnzHomePage() {
  return <RegionalHome region="anz" />
}
