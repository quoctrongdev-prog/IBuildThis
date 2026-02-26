import { LucideIcon } from 'lucide-react';
import React from 'react'

function SectionHeader({ title,icon:Icon, description }: 
    { title: string; icon:LucideIcon; description?: string }) {
  return (
    <div className=''>
     <div className='flex items-center gap-2 mb-3'>
        <Icon className='text-primary size-6' />
        <h2 className='text-3xl font-bold'>{title}</h2>
      </div>
      <p className='text-muted-foreground text-lg'>{description}</p>
    </div>
  )
}

export default SectionHeader
