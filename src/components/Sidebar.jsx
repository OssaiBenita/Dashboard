import React, { useState } from 'react';
import styled from 'styled-components';
import logo from "../assets/public/dashboard_logo.svg";
import { FaHome } from "react-icons/fa";
import { MdNavigateNext } from "react-icons/md";
import { RiLayout5Line } from "react-icons/ri";

const Sidebar = () => {
   const [dropDown, setDropDown] = useState(null);
   const [active, setActive] = useState("Dashboard");

   const handleDropDown = (menu) => {
      setDropDown((prev) => (prev === menu ? null : menu));
   };

   return (
      <SidebarBody>
         <SidebarHeader>
            <SidebarLogo>
               <img src={logo} alt="logo" />
            </SidebarLogo>
         </SidebarHeader>

         <LayoutContainer>
            <h4>NAVIGATION</h4>

            {/* First Nav */}
            <NavigationContainer
               className={active === 'Dashboard' ? 'active' : ''}
               onClick={() => {
                  handleDropDown("dashboard");
                  setActive('Dashboard');
               }}
            >
               <NavigationWrapper>
                  <NavItem>
                     <FaHome className="nav_icon" />
                     <span>Dashboard</span>
                  </NavItem>
                  <MdNavigateNext className={`nav_icon ${dropDown === "dashboard" ? "rotate" : ""}`} />
               </NavigationWrapper>
               {dropDown === "dashboard" && (
                  <DropdownContainer>
                     <p>Default</p>
                     <p>Ecomerce</p>
                     <p>CRM</p>
                     <p>Analytics</p>
                     <p>Crypto</p>
                     <p>Finance</p>
                     <p>Project</p>
                  </DropdownContainer>
               )}
            </NavigationContainer>

            {/* Second Nav */}
            <NavigationContainer
               className={active === 'Layouts' ? 'active' : ''}
               onClick={() => {
                  handleDropDown("layouts");
                  setActive('Layouts');
               }}
            >
               <NavigationWrapper>
                  <NavItem>
                     <RiLayout5Line className="nav_icon" />
                     <span>Layouts</span>
                  </NavItem>
                  <MdNavigateNext className={`nav_icon ${dropDown === "layouts" ? "rotate" : ""}`} />
               </NavigationWrapper>
               {dropDown === "layouts" && (
                  <DropdownContainer>
                     <p>Vertical</p>
                     <p>Horinzontal</p>
                     <p>Tab</p>
                     <p>Layout 1</p>
                     <p>Layout 2</p>
                  </DropdownContainer>
               )}
            </NavigationContainer>

            {/* Third Nav */}
            <NavigationContainer
               className={active === 'Widget' ? 'active' : ''}
               onClick={() => {
                  handleDropDown("widget");
                  setActive('Widget');
               }}
            >
               <NavigationWrapper>
                  <NavItem>
                     <RiLayout5Line className="nav_icon" />
                     <span>Widget</span>
                  </NavItem>
                  <MdNavigateNext className={`nav_icon ${dropDown === "widget" ? "rotate" : ""}`} />
               </NavigationWrapper>
               {dropDown === "widget" && (
                  <DropdownContainer>
                     <p>Statistics</p>
                     <p>Data</p>
                     <p>Table</p>
                     <p>User</p>
                  </DropdownContainer>
               )}
            </NavigationContainer>
         </LayoutContainer>
      </SidebarBody>
   );
};

export default Sidebar;


const SidebarBody = styled.div`
   height: 100vh;
   width: 264px;
   display: flex;
   flex-direction: column;
   gap: 20px;
   background-color: #263544;
   color: white;
   box-shadow: rgba(0, 0, 0, 0.25) 0px 14px 28px, rgba(0, 0, 0, 0.22) 0px 10px 10px;
   position: sticky;
   top: 0;
   left: 0;
   bottom: 0;
`;

const SidebarHeader = styled.div`
   width: 100%;
   height: 15%;
   display: flex;
   justify-content: center;
   align-items: center;
`;

const SidebarLogo = styled.div`
   width: 90%;
   height: 60%;

   img {
      width: 100%;
      height: 100%;
      object-fit: contain;
   }
`;

const LayoutContainer = styled.div`
   width: 100%;
   height: 40%;
   min-height: max-content;
   display: flex;
   flex-direction: column;

   h4 {
      text-align: left;
      color: white;
      font-weight: 500;
      margin-bottom: 10px;
      margin-left: 15px;
   }
`;

const NavigationContainer = styled.div`
   width: 100%;
   height: 50px;
   min-height: max-content;
   display: flex;
   align-items: center;
   flex-direction: column;

   &:hover {
      cursor: pointer;
      background-color: #021a24;
      border-left: 3px solid blue;
   }

   &.active {
      background-color: #021a24;
      border-left: 3px solid blue;
   }
`;

const NavigationWrapper = styled.div`
   width: 90%;
   height: 50px;
   display: flex;
   justify-content: space-between;
   align-items: center;
`;

const NavItem = styled.div`
   display: flex;
   gap: 20px;
   align-items: center;
   cursor: pointer;

   .nav_icon {
      color: white;
      font-size: 25px;
      transition: transform 0.3s ease;
   }

   .rotate {
      transform: rotate(90deg);
   }
`;

const DropdownContainer = styled.div`
   width: 100%;
   height: 250px;
   padding: 10px;
   display: flex;
   flex-direction: column;
   gap: 10px;
`;
