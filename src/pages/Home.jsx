import React from 'react'
import styled from 'styled-components';
import Card from '../components/Card';
import LinechartComponent from '../components/Linechart';
import BarchartComponent from '../components/BarchartComponent';

const Home = () => {
   return (
      <HomeBody>
         <HomeWrapper>
            <Hometext>Dashboard-active</Hometext>
            <Subtext>Home {">"} Dashboard {">"} Dashboard-active</Subtext>
            <CardContainer>
               <Card />
            </CardContainer>
            <ChartContainer>
               <LineChartContainer>
                  <LinechartComponent />
               </LineChartContainer>
               <BarChartContainer>
                  <BarchartComponent />
               </BarChartContainer>
            </ChartContainer>
         </HomeWrapper>
      </HomeBody>
   )
}

export default Home


const HomeBody = styled.div`
   width: 100%;
   height: max-content;
   padding-block: 30px;
   display: flex;
   justify-content: center;
   align-items: center;
   background-color: lightgray;
   `

const HomeWrapper = styled.div`
   width: 97%;
   height: 95%;
   display: flex;
   flex-direction: column;
   gap: 15px
`

const Hometext = styled.h2`
   font-size: 20px;
   font-weight: 300
   `

const Subtext = styled.h4`
   font-size: 14px;
   font-weight: 300
`
const CardContainer = styled.div`
   width: 100%;
   height: 25vh;
`

const ChartContainer = styled.div`
   width: 100%;
   height: 80vh;
   display: flex;
   justify-content: space-between;
   align-items: center;
`
const LineChartContainer = styled.div`
   width: 60%;
   height: 95%;
   background-color: white;
`
const BarChartContainer = styled.div`
   width: 37%;
   height: 95%;
   background-color: white;
`