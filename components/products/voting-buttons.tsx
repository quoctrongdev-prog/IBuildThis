'use client'
import React from 'react'
import { Button } from '../ui/button'
import { cn } from '@/lib/utils'
import { ChevronDownIcon, ChevronUpIcon } from 'lucide-react'
import { downVoteProductAction, upVoteProductAction } from '@/lib/products/product-actions'

function VotingButtons({hasVoted, voteCount, productId}:{
    hasVoted?: boolean,
    voteCount: number,
    productId: number
}) {

    const handleUpvote = async () => {
        const result = await upVoteProductAction(productId);
        console.log(result);
        
    }

    const handleDownVote = async () => {
        const result = await downVoteProductAction(productId);
        console.log(result);
        
    }

  return (
    <div onClick={(e)=>{
        e.preventDefault();
        e.stopPropagation();
    }}
      className="flex flex-col items-center gap-1 shrink-0">
                <Button 
                onClick={handleUpvote}
                variant={'ghost'} size='icon-sm'
                className={cn("h-8 w-8 text-primary cursor-pointer",
                  hasVoted ? "bg-primary/10 text-primary hover:bg-primary/20" 
                  : "hover:bg-primary/10 hover:text-primary" 
                )}>
                  <ChevronUpIcon className="size-4"/>
                </Button>
                <span className="text-sm font-semibold transition-colors
                text-foreground">{voteCount}</span>
                <Button 
                onClick={handleDownVote}
                variant={'ghost'} size='icon-sm'
                className="h-8 w-8 text-primary hover:text-destructive cursor-pointer">
                  <ChevronDownIcon className="size-4"/>
                </Button>
          </div>
 
  )
}

export default VotingButtons
