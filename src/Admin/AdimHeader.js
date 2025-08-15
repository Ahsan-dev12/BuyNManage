import React from 'react'
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import PeopleOutlineIcon from '@mui/icons-material/PeopleOutline';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import Avatar from '@mui/material/Avatar';
import { TextField } from "@mui/material";
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
function AdimHeader() {
  return (
    <>
      <Box style={{bgcolor:'#171F2F',display:'flex', justifyContent:'space-between', alignItems:'center', width:'100%',margin:'5px', borderRadius:5 }}>
        <Box sx={{display:'flex', flexDirection:'column', justifyContent:'center', width:{xs:'100%', md:'60%'}}}>
          <Typography sx={{color:'#ffff', fontWeight:700, fontSize:'32px'}}>
            Welcome to Dashdoard 👋!
          </Typography>
        </Box>
        
        <Box sx={{display:{xs:'none', md:'flex'}, justifyContent:'flex-end', alignItem:'center', width:'40%', gap:5}}>
           <Box>
           <TextField
              sx={{
                backgroundColor: "#171F2F", // background
                borderRadius: "3px",        // px ya rem dena zaroori hai
                input: {
                  color: "#fff",            // text color
                },
                "& .MuiOutlinedInput-root": {
                  "& fieldset": {
                    borderColor: "#555",    // normal border
                  },
                  "&:hover fieldset": {
                    borderColor: "#888",    // hover border
                  },
                  "&.Mui-focused fieldset": {
                    borderColor: "#ffff", // focus border
                  },
                },
              }}
              variant="outlined"
              placeholder="Search..."
              size="small"
            />
           </Box>
           <Box sx={{display:'flex',alignItem:'center',}}>
              <Avatar sx={{ bgcolor:'#22C55E', width:35, height:35, padding:1, color:'#ffff', fontWeight:600, fontSize:'16px',}}>
                AW
              </Avatar>
              <Box sx={{padding:1}}>
                <Typography sx={{color:'#98a2b3', fontSize:'.95rem',}}>
                  Ahsan <KeyboardArrowDownIcon />
                </Typography>
              </Box>
           </Box>
        </Box>
      </Box>
    </>
  )
}

export default AdimHeader