import RootDocument from '@/components/RootDocument'

export default function MalayLayout({ children }: { children: React.ReactNode }) {
  return <RootDocument locale="ms">{children}</RootDocument>
}
