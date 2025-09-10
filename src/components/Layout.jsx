import React from 'react'
import { Outlet } from 'react-router'
import Header from './Header'
import Sidebar from './Sidebar'

const Layout = () => {
   return (
      <div className="dashboardLayout_body">
         <Sidebar />
         <div className="mainContent">
            <Header />
            <div className="content">
               <Outlet />
            </div>

         </div>
      </div>
   )
}

export default Layout