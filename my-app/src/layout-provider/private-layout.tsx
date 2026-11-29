'use client'
import React, { useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'
import { ClerkProvider } from '@clerk/nextjs'
import toast from 'react-hot-toast'



import usersGlobalStore, { IUsersGlobalStore } from '@/global-store/users-store'
import { getCurrentUserFromSupabase } from '@/actions/users'
import Spinner from '@/components/ui/spinner'
import Header from './components/header'



const PrivateLayout = ({ children }: { children: React.ReactNode }) => {

    const pathname = usePathname()

    const [loading, setLoading] = useState(false)

    const {user,setUser} = usersGlobalStore() as IUsersGlobalStore


    const fetchUser = async () => {

        try{

          setLoading(true)

          const response = await getCurrentUserFromSupabase()

          if (!response.success) {
            toast.error("An error occurred while fetching user");
          }else{
            setUser(response?.data)
          } 

        }catch (error){
            toast.error("An error occurred while fetching user");
        }finally{
            setLoading(false)
        }
    }


    useEffect(() => {
       fetchUser()
    },[pathname])


    if (loading) {
        return <Spinner/>
    }


  return (
    <ClerkProvider>
      <div>
        <Header user={user!} />
        <div className="p-5">{children}</div>
      </div>
    </ClerkProvider>
  )
}

export default PrivateLayout