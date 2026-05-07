import Link from 'next/link'
import React from 'react'

import { Button } from "@/components/ui/button";
import { User } from 'lucide-react';

const Navbar = () => {
  return (
    <div className='bg-black flex w-full items-center justify-between px-8 py-4 h-30'>
        <Link href="/">
            <img src="/logo.png" alt="Logo" className="h-17 w-17 rounded-full" />
        </Link>
        <Button size="icon" variant="outline" className="hover:bg-gray-300" asChild>
            <Link href="/profile">
                <User className="h-10 w-10" />
            </Link>
        </Button>
    </div>
  )
}

export default Navbar