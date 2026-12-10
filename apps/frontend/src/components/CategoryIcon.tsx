import { BookOpen, KeyRound, Package, Shirt, Smartphone, Wallet, type LucideIcon } from 'lucide-react'

const iconsByCategory: Record<string, LucideIcon> = {
  電子機器: Smartphone,
  '財布・貴重品': Wallet,
  '衣類・傘': Shirt,
  '文房具・書籍': BookOpen,
  '鍵・カード': KeyRound,
}

export function CategoryIcon({ category, size = 28 }: { category: string; size?: number }) {
  const Icon = iconsByCategory[category] ?? Package
  return <Icon aria-hidden="true" size={size} strokeWidth={2} />
}
