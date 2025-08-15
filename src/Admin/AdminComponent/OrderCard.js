import React from 'react'
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import MoreHorizIcon from '@mui/icons-material/MoreHoriz';
import { LineChart } from '@mui/x-charts/LineChart';

function OrderCard() {
  return (
        <>
          <Box>
            <Card sx={{background:'#171F2F', borderRadius:5, height:{xs:'auto', sm:398}}}>
                <CardContent> 
                    
                  <Box sx={{marginBottom:2}}>
                      <Box  sx={{display:'flex', justifyContent:'space-between'}}>
                        <Typography sx={{color:'#ffff', fontWeight:600, fontSize:'22px', lineHeight:'31px'}}>
                          Recent Order
                        </Typography>
                        <MoreHorizIcon sx={{color:'#94a3b8'}} />
                                
                      </Box>    
                  </Box>

                   <Box>
                         <LineChart
                                xAxis={[
                                    { data: [0, 2, 3, 5, 8, 10], 
                                        color: 'white',
                                        tickLabelStyle: { fill: 'white' },
                                        lineColor: 'white',
                                        disableTicks: true
                                     }
                                ]}
                                 yAxis={[
                                    {
                                    color: 'white',
                                    tickLabelStyle: { fill: 'white' },
                                    lineColor: 'white',
                                    disableTicks: true
                                    },
                                ]}
                                series={[
                                    {
                                    data: [2, 5.5, 2, 8.5, 1.5, 5],
                                    color: '#2275FC',
                                    area: true,
                                    curve: 'smooth',
                                    showMark: true, 
                                    markSize: 6,
                                    },
                                ]}
                                height={290}
                                grid={{
                                 horizontal: true,
                                }}
    
                                sx={{
                                    '.MuiAreaElement-root': {fill: 'rgba(95, 119, 157, 0.9)'},
                                    '& .MuiChartsAxis-line': { stroke: 'white' }, // axis lines white
                                    '& .MuiChartsGrid-line': { stroke: 'gray' },
                                    '& .MuiChartsAxis-line': {
                                    stroke: 'white !important',
                                    },    
                                }}
                           />
    
                   </Box>
                </CardContent>
            </Card>
          </Box>
        </>
  )
}

export default OrderCard