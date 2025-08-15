import { useState, useEffect } from 'react';
import ProductAPI from '../../Services/ProductAPI';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CategoryIcon from '@mui/icons-material/Category';
import Typography from '@mui/material/Typography';
import MoreHorizIcon from '@mui/icons-material/MoreHoriz';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';
function TopProducts() {
    
const [product, setProduct] = useState([]);

useEffect(() => {
   async function topProduct(){
      const fetch = await ProductAPI.FetchAllProducts();
      setProduct(fetch);
   }
   topProduct();
}, [])
if (product.length === 0) {
    return (
      <h3 id="loading">Loading.....</h3>
    )
  }

  return (
   <>
      <Box>
          <TableContainer component={Paper} sx={{ bgcolor:'#171F2F', color:'#94A3B8',borderRadius:5, }} >

             <Box  sx={{display:'flex', justifyContent:'space-between', padding:2}}>
               <Typography sx={{color:'#ffff', fontWeight:600, fontSize:'22px', lineHeight:'31px'}}>
                  Top Products
               </Typography>
               < MoreHorizIcon sx={{color:'#94a3b8'}} />                          
            </Box>  

            <Table aria-label="simple table">
                <TableBody>
                   {product.slice(0, 5).map((row) => ( 
                     <TableRow
                        key={row.id}
                        sx={{
                        '& td, & th': { borderBottom: 'none' },
                         cursor: 'pointer', 
                         '&:hover': {backgroundColor: '#212D3F', 
                        }
                        }}
                       >
                       <TableCell >
                          <Box sx={{bgcolor: '#ffff', width: 35, height:35, display: 'flex',
                                justifyContent: 'center', alignItems: 'center', borderRadius: 50}}>   
                            <CategoryIcon sx={{color:'#171F2F', textAlign:'center', alignItems:'center', padding:1,  fontSize: 32}} />
                           </Box>
                        </TableCell>

                        <TableCell sx={{
                            fontSize: '0.80rem',
                            fontWeight: 800,
                            whiteSpace: 'nowrap',
                            maxWidth: 100,
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                            color:'#94A3B8'
                        }}>
                            {row.title}
                        </TableCell>

                        <TableCell sx={{
                            fontSize: '0.75rem',
                            fontWeight: 500,
                            whiteSpace: 'nowrap',
                            maxWidth: 100,
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                            color:'#94A3B8'
                        }}>
                            {row.category}
                        </TableCell>
                        <TableCell sx={{
                            fontSize: '0.75rem',
                            fontWeight: 500,
                            color:'#94A3B8'
                        }}>
                            {row.price}
                        </TableCell>
                        <TableCell sx={{
                            fontSize: '0.75rem',
                            fontWeight: 500,
                            color:'#94A3B8'
                        }}>
                          {row.rating.rate}
                        </TableCell>
                    </TableRow>
                    ))}
                </TableBody>
                            
             </Table>
          </TableContainer> 
        </Box>
   </>
  )
}

export default TopProducts