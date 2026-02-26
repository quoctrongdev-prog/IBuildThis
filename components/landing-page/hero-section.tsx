import React from 'react';
import { Button } from "@/components/ui/button";
import Link from 'next/link';
import { ArrowRight, SparklesIcon } from 'lucide-react';
import StatsCards from './stats-card';
import BadgeComponent from '@/components/common_components/BadgeComponent';


function HeroSection() {
  return (
    <section className='relative overflow-hidden
    bg-linear-to-b from-background via-background
    to-muted/20'>
     <div className='wrapper'>
        <div className='flex flex-col items-center
        justify-center lg:py-24 py-12 text-center'>
        {/* Badge  */}
        <BadgeComponent />
        <h1 className='text-5xl sm:text-6xl
        lg:text-7xl font-bold tracking-tight mb-6
        max-w-5xl'>Share What You&apos;ve Built, Discover What&apos;s Launching</h1>
        <p className='text-lg sm:text-xl
        text-muted-foreground mb-10 max-w-2xl
        leading-relaxed'>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Vitae qui illum repellendus doloribus blanditiis laborum dignissimos amet <br />
            placeat ea harum? Magni, in consectetur! Hic, aspernatur ea iusto  saepe rerum ipsum!</p>
        <div className='flex flex-col sm:flex-row
        gap-4 mb-16'>
       <Link href="/submit"> 
        <Button size='lg' className='text-base px-8 shadow-lg cursor-pointer'>
        <SparklesIcon className='size-5' />
            Share Your Project</Button></Link>
       <Link href="/explore"><Button size='lg' className='text-base px-8 shadow-lg cursor-pointer' variant='secondary'>
         Explore Projects<ArrowRight className='size-5'/></Button></Link>
        </div>
        <StatsCards />
        </div>
      </div>
    </section>
  )
}

export default HeroSection
