import { Box, Paper } from "@mui/material";
import MiniCharts from "./AdminComponent/MiniCharts";
import AdimHeader from "./AdimHeader";
import TargetChart from "./AdminComponent/TargetChart";
import SaleChart from "./AdminComponent/SaleChart";
import TopProducts from "./AdminComponent/TopProducts";
import OrderCard from "./AdminComponent/OrderCard";

function Dashboard() {
  return (
      <>
       <Box sx={{paddingLeft: 5, paddingRight:5, height: "100vh"}}>
          <Box sx={{marginTop:3, marginBottom:3, paddingBottom:1, borderBottom:'1px solid'}}>
            <AdimHeader />
          </Box>

          <Box sx={{display:{xs: 'block', sm: 'block', md: 'flex'}, gap:3 }}>

            <Box sx={{width:{xs: '100%', sm: '100%',md:'60%'}}} >
              <Box sx={{display:{xs: 'block', sm: 'flex'}, gap:3, width:'100%',}}>
                <Box sx={{width:{xs: '100%', sm: '50%'}}}>
                  <MiniCharts />
                </Box>
                <Box sx={{width:{xs: '100%', sm: '50%'}, marginTop:{xs:3, sm:0, md:0}}}>
                  <MiniCharts />
                </Box> 
              </Box>
              <Box sx={{marginTop:3,}}>
                <SaleChart />
              </Box>
            </Box>

            <Box  sx={{width:{xs: '100%', sm: '100%',md:'40%'},marginTop:{xs:3, sm:3, md:0}}}>
            <TargetChart />
            </Box>

          </Box>
          
          <Box sx={{display:{xs: 'block', sm: 'block', md: 'flex'}, gap:3, marginTop:3}}>

            <Box sx={{width:{xs: '100%', sm: '100%',md:'50%'}}}>
              <TopProducts />
            </Box>
            <Box sx={{width:{xs: '100%', sm: '100%',md:'50%'},marginTop:{xs:3, sm:3, md:0}}}>
              <OrderCard />
            </Box>
           
          </Box>
       </Box>
      </>
    // <Box
    //   display="grid"
    //   gridTemplateColumns="repeat(12, 1fr)"
    //   gridAutoRows="150px"
    //   gap={16}
    // >
    //   {/* Header */}
    //   <Paper style={{ gridColumn: "span 12", height: "100%" }}>
    //     <AdimHeader />
    //   </Paper>

    //   {/* Mini 1 */}
    //   <Paper style={{ gridColumn: "span 3", gridRow: "span 2", height: "100%" }}>
    //     <MiniCharts />
    //   </Paper>

    //   {/* Mini 2 */}
    //   <Paper style={{ gridColumn: "span 3", gridRow: "span 2", height: "100%" }}>
    //     <MiniCharts />
    //   </Paper>

    //   {/* Target Chart */}
    //   <Paper style={{ gridColumn: "span 6", gridRow: "span 4", height: "100%" }}>
    //     <TargetChart />
    //   </Paper>

    //   {/* Sale Chart */}
    //   <Paper style={{ gridColumn: "span 6", gridRow: "span 2", height: "100%" }}>
    //     <SaleChart />
    //   </Paper>

    //   {/* Product 1 */}
    //   <Paper style={{ gridColumn: "span 6", gridRow: "span 2", height: "100%" }}>
    //     <TopProducts />
    //   </Paper>

    //   {/* Product 2 */}
    //   <Paper style={{ gridColumn: "span 6", gridRow: "span 2", height: "100%" }}>
    //     <OrderCard />
    //   </Paper>
    // </Box>
  );
}

export default Dashboard;
