import type { ReactNode } from "react";
import { LocaleDocument } from "@/components/LocaleDocument";

export { viewport } from "@/components/LocaleDocument";

export default function IdRootLayout({ children }: { children: ReactNode }) {
  return <LocaleDocument lang="id">{children}</LocaleDocument>;
}
