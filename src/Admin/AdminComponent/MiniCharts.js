import React from 'react'
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import PeopleOutlineIcon from '@mui/icons-material/PeopleOutline';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
function MiniCharts() {
  return (
<>
      <Box>
        <Card sx={{ height: 200 ,display:'flex', flexDirection:'column', justifyContent:'center', padding:1,bgcolor:'#171F2F', borderRadius:5}} >
           <CardContent>
            <Box>
                <Box sx={{bgcolor: '#22C55E', width: 50, height: 50, display: 'flex', justifyContent: 'center', alignItems: 'center',     
                 borderRadius: '8px'}}>   

                 <PeopleOutlineIcon sx={{color:'#e4e7ec', textAlign:'center', alignItems:'center'}} />
                </Box>

                <Typography variant="p" sx={{color:'#98a2b3', fontSize:'.875rem', lineHeight: '50px'}}>
                Customer
                </Typography>
            </Box>
           

            <Box sx={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>   
              <Typography sx={{color:'#fff', fontSize: '32px', fontWeight: 700, }}>
                3789
              </Typography>
              <Box sx={{display:'flex', gap:1, alignItems:'center', background:'#336255',
                    borderRadius: 5, paddingLeft:1, paddingRight:1}}>

                <TrendingUpIcon sx={{color:'#22C55E', fontWeight:600, textAlign:'center', alignItems:'center', fontSize:'.875rem'}} />
                <Typography sx={{fontSize:'.875rem', color:'#22C55E', fontWeight:600}}>11.01%</Typography> 

              </Box>
              

            </Box>

           </CardContent>
        </Card>
      </Box>

    </>
  )
}

export default MiniCharts