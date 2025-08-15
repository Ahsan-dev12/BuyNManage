import React from 'react'
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import MoreHorizIcon from '@mui/icons-material/MoreHoriz';
import { LineChart } from '@mui/x-charts/LineChart';
import { BarChart } from '@mui/x-charts/BarChart';

function SaleChart() {
  return (
    <>
       <Box>
         <Card sx={{height: 260, bgcolor:'#171F2F', borderRadius:5,}}>
            <CardContent>
                <Box>
                     <Box sx={{marginBottom:2}}>
                        <Box  sx={{display:'flex', justifyContent:'space-between'}}>
                          <Typography sx={{color:'#ffff', fontWeight:600, fontSize:'22px', lineHeight:'31px'}}>
                            Monthly Sales
                           </Typography>
                          < MoreHorizIcon sx={{color:'#94a3b8'}} />
                                                    
                        </Box>
                                                
                     </Box>

                     <BarChart
                        xAxis={[
                            { data: ['Jan', 'Feb', 'Mar', 'Apr', 'May'], disableLine: true, disableTicks: true }
                        ]}
                        yAxis={[
                            { disableLine: true, disableTicks: true, disableLabels: true }
                        ]}
                        series={[
                            {
                            data: [200, 300, 250, 300, 280],
                             color: '#2377FC',     
    
      
                            }
                        ]}
                        height={200}
                        grid={{ horizontal: true }}
                        slotProps={{bar: {
                                    style: {
                                    width: '18px', 
                        }}}}
                          sx={{
                                '.MuiChartsAxis-root text': { fill: '#fff' },     // axis labels white
                                    // optional white stroke
                                '.MuiChartsTooltip-root': { color: '#fff' }       // tooltip text white
                            }}

                     />

                </Box>
                  
      
            </CardContent>
          </Card>
        </Box>
    </>
  )
}

export default SaleChart