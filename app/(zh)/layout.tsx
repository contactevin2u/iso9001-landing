import RootDocument from '@/components/RootDocument'

export default function ChineseLayout({ children }: { children: React.ReactNode }) {
  return <RootDocument locale="zh">{children}</RootDocument>
}
