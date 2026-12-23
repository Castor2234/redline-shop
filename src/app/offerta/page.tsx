import type { Metadata } from 'next'
import Offerta from '@/views/Offerta'

export const metadata: Metadata = {
  title: 'Публичная оферта',
  description: 'Публичная оферта интернет-магазина ReDLine Shop.',
  alternates: { canonical: '/offerta' },
}
export default function Page() { return <Offerta /> }
