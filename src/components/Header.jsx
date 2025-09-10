import styled from 'styled-components';
import { IoIosMenu } from "react-icons/io";
import { CiSearch } from "react-icons/ci";
import { CiBrightnessDown } from "react-icons/ci";
import { MdOutlineTranslate } from "react-icons/md";
import { BiCategoryAlt } from "react-icons/bi";
import { IoMdNotifications } from "react-icons/io";
import { CgProfile } from "react-icons/cg";

const Header = () => {
   return (
      <HeaderBody>
         <HeaderWrapper>
            <LeftNav>
               <IoIosMenu />
               <CiSearch />
            </LeftNav>
            <RightNav>
               <CiBrightnessDown />
               <MdOutlineTranslate />
               <BiCategoryAlt />
               <IoMdNotifications />
               <CgProfile />
            </RightNav>
         </HeaderWrapper>
      </HeaderBody>
   )
}

export default Header

const HeaderBody = styled.div`
   width: 100%;
   height: 15vh;
   display: flex;
   justify-content: center;
   align-items: center;
   background: rgba(255, 255, 255, 0.2); 
   backdrop-filter: blur(10px); 
   position: sticky;
   top: 0
`
const HeaderWrapper = styled.div`
   width: 95%;
   height: 100%;
   display: flex;
   justify-content: space-between;
   align-items: center;
`

const LeftNav = styled.div`
   width: 20%;
   height: 100%;
   display: flex;
   align-items: center;
   font-size: 30px;
   gap: 25px
 `
const RightNav = styled.div`
   width: 40%;
   height: 100%;
   display: flex;
   justify-content: flex-end;
   align-items: center;
   font-size: 30px;
   gap: 25px;
   padding-right: 10px
`