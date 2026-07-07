import React from 'react'
import MainLayout from './components'

const CustomLayout = ({children}: { children: React.ReactNode }) => {
  return (
    <div>
        <MainLayout>
            {children}
        </MainLayout>
    </div>
  )
}

export default CustomLayout