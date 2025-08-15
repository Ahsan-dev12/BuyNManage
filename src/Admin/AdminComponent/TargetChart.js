import React from 'react'
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Typography from '@mui/material/Typography';
import CardContent from '@mui/material/CardContent';
import MoreHorizIcon from '@mui/icons-material/MoreHoriz';
import { Gauge, gaugeClasses } from '@mui/x-charts/Gauge';
import { GlobalStyles } from '@mui/material';
import ArrowDownwardIcon from '@mui/icons-material/ArrowDownward';
import ArrowUpwardIcon from '@mui/icons-material/ArrowUpward';
function TargetChart() {
    const settings = {
    width: 200,
    height: 200,
    value: 80,
  };
  return (
    <>
       <Box sx={{ }}>
         <Card sx={{height:{xs:'auto', sm:482}, display:'flex', flexDirection:'column', justifyContent:'center', 
             bgcolor:'#171F2F', borderRadius:5,}} >
             <CardContent>
              <Box>
                <Box sx={{bgcolor:'#101828',borderRadius:5,padding:3,}}>
                
                    <Box  sx={{display:'flex', justifyContent:'space-between',}}>

                      <Box>
                        <Typography sx={{color:'#ffff', fontWeight:600, fontSize:'22px', lineHeight:'31px'}}>
                           Monthly Target
                        </Typography>
                        <Typography sx={{color:'#94a3b8',fontSize:'14px', lineHeight:'31px'}}>
                          Target you’ve set for each month
                        </Typography>
                      </Box>
                      <Box>
                        < MoreHorizIcon sx={{color:'#94a3b8'}} /> 
                      </Box>
                                                     
                    </Box> 

                    <Box sx={{display:'flex', flexDirection:'column', justifyContent:'center', alignItems:'center', paddingBottom:3}}>
                      <Box  sx={{ '--mui-gauge-value-text-color': '#fff' }}>
                        <Gauge
                            {...settings}
                              cornerRadius="50%"
                              sx={(theme) => ({
                                  [`& .${gaugeClasses.valueText}`]: {
                                    fontSize: 40,
                                    fontWeight:700
                                    
                                  },
                                  '& text': {
                                      fill: '#fff !important', 
                                    },
                                  [`& .${gaugeClasses.valueArc}`]: {
                                    fill: '#718EF8',
                                  },
                                  [`& .${gaugeClasses.referenceArc}`]: {
                                    fill: '#ffff',
                                  },
                            })}
                          />
                      </Box>
                      <Box sx={{}}>
                            <Typography sx={{color:'#94a3b8',fontSize:'14px', display:'flex', flexDirection:'column', justifyContent:'center', alignItems:'center', textAlign:'center'}}>
                              You earn $3287 today, it's higher than last month.Keep up your good work!
                            </Typography>
                      </Box>
                    </Box>
                </Box> 


                 <Box sx={{display:'flex', justifyContent:'space-evenly', alignItems:'center', marginTop:1, marginBottom:-1, padding:0}}>
                      <Box sx={{display:'flex', flexDirection:'column', justifyContent:'center', alignItems:'center',     alignContent:'center'}}>
                        <Box>
                          <Typography sx={{color:'#94a3b8', fontSize:'14px', lineHeight:'27px', textAlign:'center'}}>
                            Target
                        </Typography>
                        </Box>
                        <Box sx={{display:'flex', justifyContent:'center', alignItems:'center'}}>
                          <Typography sx={{color:'#ffff', fontWeight:600, fontSize:'22px', lineHeight:'31px'}}>
                            20k
                        </Typography>
                          <ArrowDownwardIcon sx={{color:'#F03933', fontSize:'20px', marginLeft:0.5}} />
                        </Box>                       
                      </Box>  
                      <Box sx={{display:'flex', flexDirection:'column', justifyContent:'center', alignItems:'center'}}>
                        <Box>
                          <Typography sx={{color:'#94a3b8', fontSize:'14px', lineHeight:'27px'}}>
                           Revenue
                        </Typography>
                        </Box>
                        <Box sx={{display:'flex', justifyContent:'center', alignItems:'center'}}>
                          <Typography sx={{color:'#ffff', fontWeight:600, fontSize:'22px', lineHeight:'31px'}}>
                            20k
                        </Typography>
                          <ArrowUpwardIcon sx={{color:'#049554', fontSize:'20px', marginLeft:0.5}} />
                        </Box>                       
                      </Box>  
                      <Box sx={{display:'flex', flexDirection:'column', justifyContent:'center', alignItems:'center'}}>
                        <Box>
                          <Typography sx={{color:'#94a3b8', fontSize:'14px', lineHeight:'27px'}}>
                            Today
                        </Typography>
                        </Box>
                        <Box sx={{display:'flex', justifyContent:'center', alignItems:'center'}}>
                          <Typography sx={{color:'#ffff', fontWeight:600, fontSize:'22px', lineHeight:'31px'}}>
                            20k
                        </Typography>
                          <ArrowUpwardIcon sx={{color:'#049554', fontSize:'20px', marginLeft:0.5}} />
                        </Box>                       
                      </Box>  
                      
                 </Box>
              </Box>   
             </CardContent>
         </Card>
       </Box>
       
    </>
  )
}

export default TargetChart