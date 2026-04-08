/** Admin login muss nie aus einem kaputten Full-Route-Cache kommen (hilft gegen stale .next in Dev). */
export const dynamic = 'force-dynamic';

export default function AdminLoginLayout({ children }: { children: React.ReactNode }) {
  return children;
}
