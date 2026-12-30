import { PageShell } from '@altinone/ui';

export default function StaffLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return <PageShell>{children}</PageShell>;
}
