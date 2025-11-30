import React, { useContext } from 'react'
import { ShopContext } from '../ShopContext'
import { useParams } from 'react-router-dom'
import Bradcrum from './Bradcrum';
import ProductDesplay from './ProductDesplay';
function product() {
  const { allProduct } = useContext(ShopContext)
  const { productId } = useParams(); 
  const productData = allProduct.find((e) => e.id === Number(productId))
  return (
    <div>
      <Bradcrum productData={productData} />
      <ProductDesplay product={productData} />
    </div>
  )
}

export default product
