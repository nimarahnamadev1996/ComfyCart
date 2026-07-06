'use client'
import React, { useState } from 'react'
import { SignUp, SignIn } from "@clerk/nextjs";
import { useSearchParams } from 'next/navigation';


import { Button } from '@/components/ui/button';
import { Sheet,SheetContent,SheetHeader,SheetTitle, } from '@/components/ui/sheet';




const menuItems = [
    {
      name: "About",
      path: "/about",
    },
    {
      name: "Contact",
      path: "/contact",
    },
  ];

const HomePage = () => {

 const [openSignInForm, setOpenSignInForm] = useState(false); 

 const searchParams = useSearchParams();

 const formType = searchParams.get("formType");

  return (
    <div className='p-3 md:p-6 lg:px-20'>

      <div className='flex justify-between items-center'>
        <h1 className="font-bold text-sm text-primary md:text-xl lg:text-2xl">
          <b>ComfyCart</b>
        </h1>

        <div className='flex gap-5 items-center'>
          {
            menuItems.map((item,index) => (
              <div key={index} className="text-sm text-gray-600 font-bold">
                {item.name}
              </div>
            ))
          }

          <Button onClick={() =>setOpenSignInForm(true)}>SignIn</Button>
        </div>
      </div>


      <div className='grid grid-cols-1 lg:grid-cols-2 mt-10 gap-5 min-h-[80vh] items-center'>
        <div className='col-span-1'>
          <div>
            <h1 className=" text-2xl lg:text-4xl font-bold text-primary">
              Comfy<b className="text-orange-600">Cart</b>
            </h1>
            <p className="text-gray-600 text-sm font-semibold">
              ComfyCart is a platform that connects farmers to buyers
              and provides a platform for farmers to sell their produce directly
              to consumers. Here you can find fresh farm produce at affordable
              prices.
            </p>
          </div>
        </div>

         <div className="col-span-1 flex justify-center lg:justify-end">
          <img
            src="https://next-supa-agri-marketplace.vercel.app/hero.jpg"
            className="w-auto h-80 object-contain"/>
        </div>
      </div>

      <Sheet open={openSignInForm} onOpenChange={setOpenSignInForm}>
        <SheetContent>
           <SheetHeader>
            <SheetTitle></SheetTitle>
          </SheetHeader>


          <div>
            {formType === "signup" ? (
              <SignUp routing="hash" signInUrl="/?formType=signin" />
            ) : (
              <SignIn routing="hash" signUpUrl="/?formType=signup" />
            )}
          </div>
        </SheetContent>
      </Sheet>
      
    </div>
  )
}

export default HomePage