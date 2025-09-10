import React, { useState } from 'react'
import styled from 'styled-components'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';


const LinechartComponent = () => {
   const [active, setActive] = useState('30D');

   const handleClick = (period) => {
      setActive(period);
   };

   const chartData = [
      { name: 'Jan', 'Page Views': 87, 'Sessions': 31 },
      { name: 'Feb', 'Page Views': 76, 'Sessions': 40 },
      { name: 'Mar', 'Page Views': 65, 'Sessions': 50 },
      { name: 'Apr', 'Page Views': 89, 'Sessions': 51 },
      { name: 'May', 'Page Views': 95, 'Sessions': 42 },
      { name: 'Jun', 'Page Views': 85, 'Sessions': 76 },
      { name: 'Jul', 'Page Views': 89, 'Sessions': 77 },
   ];

   return (
      <ChartBody>
         <ChartHeader>
            <Title>Real-time Analytics</Title>
            <ButtonGroupWrapper>
               <Button
                  className={active === '7D' ? 'active' : ''}
                  onClick={() => handleClick('7D')}
               >
                  7D
               </Button>
               <Button
                  className={active === '30D' ? 'active' : ''}
                  onClick={() => handleClick('30D')}
               >
                  30D
               </Button>
               <Button
                  className={active === '90D' ? 'active' : ''}
                  onClick={() => handleClick('90D')}
               >
                  90D
               </Button>
            </ButtonGroupWrapper>
         </ChartHeader>

         <ChartContent>
            <ResponsiveContainer width="100%" height="98%">
               <LineChart
                  data={chartData}
                  margin={{ top: 20, right: 30, left: 0, bottom: 5 }}
               >
                  <CartesianGrid vertical={false} strokeDasharray="" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Line type="monotone" dataKey="Page Views" stroke="#4c6ef5" strokeWidth={3} activeDot={{ r: 8 }} />
                  <Line type="monotone" dataKey="Sessions" stroke="#8884d8" strokeWidth={3} activeDot={{ r: 8 }} />
               </LineChart>
            </ResponsiveContainer>
         </ChartContent>
      </ChartBody>
   );
};

export default LinechartComponent;


const ChartBody = styled.div`
   width: 100%;
   height: 100%;
   background-color: #F2F5F9;
`;

const ChartHeader = styled.div`
   width: 100%;
   height: 17%;
   padding-inline: 20px;
   border-bottom: 1px solid #8888;
   display: flex;
   justify-content: space-between;
   align-items: center;
`;

const Title = styled.h4`
   font-size: 18px;
   font-weight: 500;
`;

const ButtonGroupWrapper = styled.div`
  display: flex;
  border-radius: 8px;
  border: 2px solid #12b886;
  overflow: hidden;
  width: 160px;
`;

const Button = styled.button`
  padding: 10px 12px;
  background-color: transparent;
  border: none;
  font-size: 16px;
  font-weight: 500;
  color: #12b886;
  cursor: pointer;
  transition: background-color 0.3s, color 0.3s;
  outline: none;

  &:not(:last-child) {
    border-right: 2px solid #12b886;
  }

  &.active {
    background-color: #4c6ef5;
    color: #fff;
  }

  &:hover {
    background-color: rgba(255, 255, 255, 0.1);
  }
`;

const ChartContent = styled.div`
   width: 100%;
   height: 85%;
   display: flex;
   justify-content: center;
   align-items: center;
`;
