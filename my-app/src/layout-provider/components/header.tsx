'use client'
import React, { useState } from 'react'
import { useRouter } from 'next/navigation';


import { IUser } from '@/interfaces';
import { Button } from "@/components/ui/button";
import { Menu } from 'lucide-react';
import MenuItems from './menu-items';


const Header = ({user}: {user: IUser}) => {

   const [openMenuItems, setOpenMenuItems] = useState(false)
   
   const router = useRouter();

  return (
    <div className="bg-primary p-5 flex justify-between items-center">
        <div className="p-2 bg-white rounded-2xl flex items-center">
          <img
           src="https://next-supa-agri-marketplace.vercel.app/hero.jpg"
           className="w-8 h-8 object-contain"/>
        </div>

         <div className="flex items-center gap-5">
        <h1 className="text-sm text-white">{user?.name}</h1>

        <Button onClick={() => setOpenMenuItems(true)}>
          <Menu size={14} className="text-white cursor-pointer" />
        </Button>
      </div>

      {
        openMenuItems && (
            <MenuItems
              openMenuItems={openMenuItems}
             setOpenMenuItems={setOpenMenuItems}/>
        )
      }
    </div>
  )
}

export default Header