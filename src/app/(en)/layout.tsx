import type { ReactNode } from "react";
import { LocaleDocument } from "@/components/LocaleDocument";

export { viewport } from "@/components/LocaleDocument";

export default function EnRootLayout({ children }: { children: ReactNode }) {
  return <LocaleDocument lang="en">{children}</LocaleDocument>;
}
