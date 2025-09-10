import React from 'react'
import styled from 'styled-components';
import card1 from "../assets/public/card1.png"
import card2 from "../assets/public/card2.png"
import card3 from "../assets/public/card3.png"
import card4 from "../assets/public/card4.png"

const Card = () => {
   const dashboardData = [
      {
         title: "Total Revenue",
         value: "$847,290",
         trend: "+12.5% from last month",
         isPositive: true,
         cardType: "blue",
         backgroundColor: "#4680FF",
         image: card1
      },
      {
         title: "Active Users",
         value: "24,689",
         trend: "+8.2% from last week",
         isPositive: true,
         cardType: "teal",
         backgroundColor: "#00BCD4",
         image: card2
      },
      {
         title: "Orders",
         value: "1,847",
         trend: "-2.1% from yesterday",
         isPositive: false,
         cardType: "green",
         backgroundColor: "#4CAF50",
         image: card3
      },
      {
         title: "Conversion Rate",
         value: "3.47%",
         trend: "+0.3% from last month",
         isPositive: true,
         cardType: "blue",
         backgroundColor: "#4680FF",
         image: card4
      }
   ];
   return (
      <CardBody>
         {
            dashboardData.map((e, index) => (
               <Cardwrapper style={{ backgroundColor: e.backgroundColor }} key={index}>
                  <InnerWrapper>
                     <WrapperLeft>
                        <Title>{e.title}</Title>
                        <Price>{e.value}</Price>
                        <Duration>{e.trend}</Duration>
                     </WrapperLeft>
                     <ImageContainer>
                        <img src={e.image} alt="" />
                     </ImageContainer>
                  </InnerWrapper>
               </Cardwrapper>
            ))
         }
      </CardBody>
   )
}

export default Card

const CardBody = styled.div`
   width: 100%;
   height: 100%;
   display: flex;
   justify-content: space-between;
   align-items: center;
`

const Cardwrapper = styled.div`
   width: 23%;
   height: 100%;
   display: flex;
   justify-content: center;
   align-items: center;
`
const InnerWrapper = styled.div`
   width: 80%;
   height: 80%;
   display: flex;
   align-items: center;
`
const WrapperLeft = styled.div`
   width: 65%;
   height: 100%;
   display: flex;
   flex-direction: column;
   justify-content: center;
`

const Title = styled.h2`
   font-size: 14px;
   font-weight: 400;
   color: white
`
const Price = styled.h2`
   font-size: 25px;
   font-weight: 400;
   color: white
`
const Duration = styled.h2`
   font-size: 13px;
   font-weight: 400;
   color: white
`
const ImageContainer = styled.div`
   width: 35%;
   height: 50%;

img{
   width: 100%;
   height: 100%;
   object-fit: contain;
}
`