import { cn } from '@/lib/utils'
import { EyeIcon, RocketIcon, UserIcon } from 'lucide-react'
import React from 'react'

function StatsCards() {

    const statsData = [
        {
            icon: RocketIcon, value: "2.5K+", label: "Projects Shared"
        },
        {
            icon: UserIcon, value: "10K+", label: "Active Creators", 
        },
        {
            icon: EyeIcon, value: "50K+", label: "Monthly Visitors", 
        }
    ] 

  return (
    <div className='flex w-full justify-evenly items-center space-y-2'>
      {statsData.map((stat, index)=>(
        <div key={index}>
           <div className='flex flex-col items-center justify-center gap-2'>
             <div className='flex items-center justify-center gap-2'>
                <stat.icon className='size-5 text-primary/70' />
                <p className='text-3xl sm:text-4xl font-bold'>{stat.value}</p>
             </div> 
             <p className='flex flex-col text-sm text-muted-foreground'>{stat.label}</p>
           </div>
        </div>
      ))}
    </div>
  )
}

export default StatsCards
