import React from 'react'


import PageTitle from '@/components/ui/page-title'
import ProductForm from '../_common/product-form'


const AddProductPage = () => {
  return (
    <div>
        <PageTitle title="Add Product" />
        <ProductForm formType="add" />
    </div>
  )
}

export default AddProductPage