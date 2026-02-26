import SectionHeader from '@/components/common_components/section-header'
import { SparklesIcon } from 'lucide-react'
import React from 'react'
import Product from '../products/[slug]/page'
import ProductSubmitForm from '@/components/products/product-submit-form'

function SubmitPage() {
  return (
   <section className='py-20'>
        {/* neu dat ten file la page.tsx thi no se hien o tren url
        ten khac thi khong hien */}
        <div className='wrapper'>
            <div className='mb-12'>
                <SectionHeader
                title='Submit Your Product'
                icon={SparklesIcon}
                description='Share your creation with community. Your submission will be
                reviewed before going live.' />
                </div>
            <div className='max-w-2xl mx-auto'>
            <ProductSubmitForm />
            </div>
        </div>
    </section>
  )
}

export default SubmitPage