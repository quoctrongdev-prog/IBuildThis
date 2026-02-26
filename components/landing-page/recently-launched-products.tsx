import React from 'react'
import SectionHeader from '@/components/common_components/section-header'
import {  CalendarIcon, RocketIcon } from 'lucide-react'
import ProductCard from '@/components/products/product-card'
import EmptyState from '@/components/common_components/empty-state'
import { getRecentlyFeaturedProducts } from '@/lib/products/product-select'

async function RecentlyLaunchedProducts() {
    const recentlyLaunchedProducts = await getRecentlyFeaturedProducts();
  return (
    <section className='py-20'>
        <div className='wrapper space-y-12'>
            <SectionHeader 
            title="Recently Launched"
            icon={RocketIcon}
            description='The most recently launched products'
            />
           
            {recentlyLaunchedProducts.length > 0 ? ( 
            <div className='grid-wrapper'>
                {recentlyLaunchedProducts.map((product)=>(
                    <ProductCard key={product.id} product={product}/>
                ))}
            </div> ) : (
            <EmptyState message="No products launched in the last week. Check back soon
            for new launches." icon={CalendarIcon}/>
        )}
        </div>
    </section>
  )
}

export default RecentlyLaunchedProducts