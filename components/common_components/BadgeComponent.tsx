import React from 'react';
import { Badge } from "@/components/ui/badge";


function BadgeComponent() {
  return (
    <div>
      <Badge variant="outline" className='px-4 py-2 mb-8
    text-sm backdrop-blur-sm'>
        <span className='relative flex h-2 w-2'>
            <span className='animate-ping absolute
            inline-flex h-full w-full rounded-full 
            bg-primary opacity-75' />
            <span className='relative inline-flex 
            rounded-full bg-primary h-2 w-2' />
        </span>
            <span className='text-muted-foreground'>Join thousands of creators sharing their work</span>
        </Badge>
    </div>
  )
}

export default BadgeComponent
