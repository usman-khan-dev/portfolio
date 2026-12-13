export default function Tag({ children }: { children: React.ReactNode }) {
  return <li className="rounded-full bg-accent-soft px-3 py-1 text-sm text-accent">{children}</li>;
}
