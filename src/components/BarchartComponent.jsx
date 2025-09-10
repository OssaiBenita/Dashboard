import { PieChart } from '@mui/x-charts/PieChart'
import React from 'react'
import styled from 'styled-components'

const BarchartComponent = () => {
   const deviceData = [
      { name: 'Desktop', value: 45.8, color: '#4c6ef5' },
      { name: 'Mobile', value: 38.7, color: '#12b886' },
      { name: 'Tablet', value: 15.5, color: '#40c057' },
   ];

   return (
      <BarChartBody>
         <ChartHeader>
            <Title>Device Analytics</Title>
         </ChartHeader>
         <BarChartWrapper>
            <PieChart
               series={[
                  {
                     data: [
                        { id: 0, value: 10 },
                        { id: 1, value: 15 },
                        { id: 2, value: 20 },
                     ],
                  },
               ]}
               width={150}
               height={150}
            />
         </BarChartWrapper>
         <DeviceMetricsWrapper>
            {deviceData.map((device, index) => (
               <DeviceMetric key={index}>
                  <DeviceDetails>
                     <IconAndName>
                        <DeviceIcon color={device.color}>
                           {device.name === 'Desktop' && '💻'}
                           {device.name === 'Mobile' && '📱'}
                           {device.name === 'Tablet' && '📱'}
                        </DeviceIcon>
                        <DeviceName>{device.name}</DeviceName>
                     </IconAndName>
                     <MetricValue>{device.value}%</MetricValue>
                  </DeviceDetails>
                  <ProgressContainer>
                     <ProgressBar width={device.value} color={device.color} />
                  </ProgressContainer>
               </DeviceMetric>
            ))}
         </DeviceMetricsWrapper>
      </BarChartBody>
   )
}

export default BarchartComponent

const BarChartBody = styled.div`
    width: 100%;
    height: 100%;
    display: flex;
    flex-direction: column;
    padding-bottom: 20px;
`

const ChartHeader = styled.div`
    width: 100%;
    height: 17%;
    padding: 20px;
    border-bottom: 1px solid #8888;
    display: flex;
    justify-content: space-between;
    align-items: center;
`

const Title = styled.h4`
    font-size: 18px;
    font-weight: 500;
`;

const BarChartWrapper = styled.div`
    width: 100%;
    height: 45%;
    display: flex;
    align-items: center;
    justify-content: center;
`;

const DeviceMetricsWrapper = styled.div`
    width: 100%;
    padding: 20px;
    display: flex;
    flex-direction: column;
    gap: 20px;
`;

const DeviceMetric = styled.div`
    width: 100%;
    display: flex;
    flex-direction: column;
    gap: 8px;
`;

const DeviceDetails = styled.div`
    width: 100%;
    display: flex;
    justify-content: space-between;
    align-items: center;
`;

const IconAndName = styled.div`
    display: flex;
    align-items: center;
    gap: 10px;
`;

const DeviceIcon = styled.span`
    font-size: 24px;
    color: ${({ color }) => color};
`;

const DeviceName = styled.span`
    font-size: 1rem;
    font-weight: 500;
    color: #333;
`;

const MetricValue = styled.span`
    font-size: 1rem;
    font-weight: 500;
    color: #333;
`;

const ProgressContainer = styled.div`
    width: 100%;
    height: 6px;
    background-color: #f0f2f5;
    border-radius: 3px;
    overflow: hidden;
`;

const ProgressBar = styled.div`
    height: 100%;
    background-color: ${({ color }) => color};
    width: ${({ width }) => `${width}%`};
    border-radius: 3px;
    transition: width 0.5s ease-in-out;
`;
