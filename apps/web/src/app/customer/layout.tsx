import { PageShell } from '@altinone/ui';

export default function CustomerLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return <PageShell>{children}</PageShell>;
}
