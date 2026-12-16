import { useState } from 'react'
import CategoryPanel from './CategoryPanel.jsx'
import ProductPanel from './ProductPanel.jsx'
import { PageHeader, Tabs } from '../../components/common/UI.jsx'

export default function CatalogueManagement() {
  const [tab, setTab] = useState('categories')
  return (
    <>
      <PageHeader title="Categories and products" text="The shared catalogue used by every shop" />
      <Tabs value={tab} onChange={setTab} tabs={[['categories', 'Categories'], ['products', 'Products']]} />
      {tab === 'categories' ? <CategoryPanel /> : <ProductPanel />}
    </>
  )
}
