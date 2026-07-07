import { getCurrentUserFromSupabase } from '@/actions/users';
import { currentUser } from '@clerk/nextjs/server'
import React from 'react'

const UserShopPage = async() => {

    const user = await getCurrentUserFromSupabase()
    console.log(user);
    

  return (
    <div>
        <h1>UserShopPage</h1>

        <h3>Email:{user?.data?.email}</h3>
        <p>Name:{user?.data?.name}</p>
    </div>
  )
}

export default UserShopPage