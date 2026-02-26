import React from 'react'
import SectionHeader from '../common_components/section-header'
import { ArrowRightIcon, StarIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import ProductCard from '@/components/products/product-card'
import { getFeaturedProducts } from '@/lib/products/product-select'

// const featuredProducts = [
//     {
//         id:1,
//         name: 'Quốc Trọng',
//         description: "A toolkit for creating parity products",
//         tags: ["Social Media", "Global"],
//         votes: 615,
//         isFeatured: true
//     },
//      {
//         id:2,
//         name: 'Nguyễn Văn A',
//         description: "A toolkit for creating parity products GG",
//         tags: ["Social Media", "Global", "GG"],
//         votes: 315,
//         isFeatured: false
//     }
// ]
export default async function FeaturedProducts() {
    const featuredProducts = await getFeaturedProducts();
  return (
    <section className='py-20 bg-muted/20'>
      <div className='wrapper'>
        <div className='flex items-center
            justify-between mb-8 '>
        <SectionHeader title='Featured Today' icon={StarIcon} 
            description='Discover our most popular products'/>
        <Link href='/explore'>
        <Button variant='outline'className='hidden sm:flex'>
            View All <ArrowRightIcon />
            </Button></Link>
        </div>
        <div className='grid-wrapper'>
            {featuredProducts.map((product)=>(
                <ProductCard key={product.id} product={product}/>
            ))}
        </div>
      </div>
    </section>
  )
}
