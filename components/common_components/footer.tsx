import React from 'react'
import { Logo } from './header'

function Footer() {
  return (
    <footer className='border-t bg-muted/20 py-12'>
      <div className='wrapper'>
        
        <div className='flex items-center justify-evenly'>
          <Logo /> <span className='text-lg font-bold'>IBuildThis Inc.  All rights reserved.  Vũ Quốc Trọng</span>
        </div>
      </div>
      </footer>
  )
}

export default Footer