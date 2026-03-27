// import React, { useState, useMemo } from "react";
// import {
//   Box,
//   CssBaseline,
//   ThemeProvider,
//   createTheme,
//   Drawer,
//   List,
//   ListItem,
//   ListItemIcon,
//   ListItemText,
//   Typography,
//   IconButton,
//   Avatar,
//   Grid,
//   Paper,
//   Button,
//   Switch,
//   Table,
//   TableBody,
//   TableCell,
//   TableContainer,
//   TableHead,
//   TableRow,
//   Chip,
//   Stack,
//   useMediaQuery,
// } from "@mui/material";
// import {
//   Dashboard as DashboardIcon,
//   Inventory2Outlined,
//   MessageOutlined,
//   PeopleOutline,
//   SettingsOutlined,
//   LogoutOutlined,
//   CalendarToday,
//   NotificationsNone,
//   WbSunny,
//   DarkMode,
//   ArrowUpward,
//   ArrowDownward,
//   MoreHoriz,
//   CheckBoxOutlined,
//   DescriptionOutlined,
//   AccountBalanceWalletOutlined,
// } from "@mui/icons-material";
// import {
//   BarChart,
//   Bar,
//   XAxis,
//   YAxis,
//   Tooltip,
//   ResponsiveContainer,
//   LineChart,
//   Line,
//   PieChart,
//   Pie,
//   Cell,
// } from "recharts";

// // --- Constants & Data ---

// const drawerWidth = 260;

// // Exact colors extracted from the image
// const colors = {
//   light: {
//     bg: "#F4F5F7", // Light grey background
//     paper: "#FFFFFF",
//     textPrimary: "#1A1C24",
//     textSecondary: "#8F95A2",
//     primary: "#4C6FFF", // Blue accent
//     success: "#2ED47A",
//     warning: "#FFB946",
//     danger: "#F7685B",
//     sidebarBg: "#FFFFFF",
//   },
//   dark: {
//     bg: "#10121B", // Deep dark background
//     paper: "#1F212D", // Card background
//     textPrimary: "#FFFFFF",
//     textSecondary: "#6C6F80",
//     primary: "#4C6FFF",
//     success: "#2ED47A",
//     warning: "#FFB946",
//     danger: "#F7685B",
//     sidebarBg: "#181A25",
//   },
// };

// const salesData = [
//   { name: "JAN", val: 200 },
//   { name: "FEB", val: 150 },
//   { name: "MAR", val: 280 },
//   { name: "APR", val: 170 },
//   { name: "MAY", val: 220 },
//   { name: "JUN", val: 350 },
//   { name: "JUL", val: 290 },
//   { name: "AUG", val: 150 },
//   { name: "SEP", val: 320 },
//   { name: "OCT", val: 400 },
//   { name: "NOV", val: 380 },
//   { name: "DEC", val: 500 },
// ];

// const activityData = [
//   { name: "1", val: 400 },
//   { name: "2", val: 300 },
//   { name: "3", val: 350 },
//   { name: "4", val: 200 },
//   { name: "5", val: 280 },
//   { name: "6", val: 350 },
//   { name: "7", val: 500 },
// ];

// const pieData1 = [
//   { name: "A", value: 62 },
//   { name: "B", value: 26 },
//   { name: "C", value: 12 },
// ];
// const pieData2 = [
//   { name: "A", value: 70 },
//   { name: "B", value: 30 },
// ];
// const PIE_COLORS = ["#FFB946", "#F4F5F7", "#E2E2EA"]; // Yellow theme
// const PIE_COLORS_BLUE = ["#4C6FFF", "#F4F5F7"]; // Blue theme

// const orders = [
//   {
//     id: 1,
//     name: "Press",
//     city: "London",
//     date: "22.08.2022",
//     status: "Delivered",
//     price: "$920",
//     img: "https://i.pravatar.cc/150?u=1",
//   },
//   {
//     id: 2,
//     name: "Marina",
//     city: "Man city",
//     date: "24.08.2022",
//     status: "Processed",
//     price: "$452",
//     img: "https://i.pravatar.cc/150?u=2",
//   },
//   {
//     id: 3,
//     name: "Alex",
//     city: "Unknown",
//     date: "18.08.2022",
//     status: "Cancelled",
//     price: "$1200",
//     img: "https://i.pravatar.cc/150?u=3",
//   },
//   {
//     id: 4,
//     name: "Robert",
//     city: "New York",
//     date: "03.08.2022",
//     status: "Delivered",
//     price: "$1235",
//     img: "https://i.pravatar.cc/150?u=4",
//   },
// ];

// // --- Components ---

// const StatCard = ({
//   title,
//   value,
//   sub,
//   icon,
//   trend,
//   type = "basic",
//   chartColor,
// }) => {
//   return (
//     <Paper
//       sx={{
//         p: 2.5,
//         height: "100%",
//         borderRadius: 4,
//         position: "relative",
//         display: "flex",
//         flexDirection: "column",
//         justifyContent: "space-between",
//       }}
//     >
//       <Box
//         display="flex"
//         justifyContent="space-between"
//         alignItems="flex-start"
//       >
//         <Box>
//           <Typography
//             variant="body2"
//             color="textSecondary"
//             sx={{ mb: 1, fontWeight: 500 }}
//           >
//             {title}
//           </Typography>
//           <Typography variant="h4" sx={{ fontWeight: 700, mb: 0.5 }}>
//             {value}
//           </Typography>
//         </Box>
//         {type === "basic" && (
//           <Box
//             sx={{
//               width: 40,
//               height: 40,
//               borderRadius: 3,
//               display: "flex",
//               alignItems: "center",
//               justifyContent: "center",
//               border: "1px solid",
//               borderColor: "divider",
//             }}
//           >
//             {icon}
//           </Box>
//         )}
//         {type === "chart" && (
//           <Box sx={{ width: 60, height: 60 }}>
//             <ResponsiveContainer width="100%" height="100%">
//               <PieChart>
//                 <Pie
//                   data={
//                     type === "chart"
//                       ? title === "Users"
//                         ? pieData1
//                         : pieData2
//                       : []
//                   }
//                   innerRadius={18}
//                   outerRadius={28}
//                   paddingAngle={0}
//                   dataKey="value"
//                   startAngle={90}
//                   endAngle={-270}
//                   stroke="none"
//                 >
//                   {pieData1.map((entry, index) => (
//                     <Cell
//                       key={`cell-${index}`}
//                       fill={
//                         title === "Users"
//                           ? PIE_COLORS[index % PIE_COLORS.length]
//                           : PIE_COLORS_BLUE[index % 2]
//                       }
//                     />
//                   ))}
//                 </Pie>
//               </PieChart>
//             </ResponsiveContainer>
//           </Box>
//         )}
//       </Box>

//       {sub && (
//         <Stack direction="row" alignItems="center" spacing={1} mt={1}>
//           {trend && (
//             <Typography
//               variant="caption"
//               color={trend === "up" ? "success.main" : "error.main"}
//               sx={{ fontWeight: 700, display: "flex", alignItems: "center" }}
//             >
//               {trend === "up" ? (
//                 <ArrowUpward fontSize="inherit" />
//               ) : (
//                 <ArrowDownward fontSize="inherit" />
//               )}{" "}
//               {sub.split(" ")[0]}
//             </Typography>
//           )}
//           <Typography variant="caption" color="textSecondary">
//             {trend ? sub.split(" ").slice(1).join(" ") : sub}
//           </Typography>
//         </Stack>
//       )}
//     </Paper>
//   );
// };

// const StatusPill = ({ status }) => {
//   let color = "default";
//   let bg = "#eee";
//   let text = "#555";

//   if (status === "Delivered") {
//     bg = "rgba(46, 212, 122, 0.1)";
//     text = "#2ED47A";
//   }
//   if (status === "Processed") {
//     bg = "rgba(255, 185, 70, 0.1)";
//     text = "#FFB946";
//   }
//   if (status === "Cancelled") {
//     bg = "rgba(247, 104, 91, 0.1)";
//     text = "#F7685B";
//   }

//   return (
//     <Box
//       sx={{
//         bgcolor: bg,
//         color: text,
//         px: 1.5,
//         py: 0.5,
//         borderRadius: 2,
//         display: "inline-block",
//         fontSize: "0.75rem",
//         fontWeight: 600,
//       }}
//     >
//       {status}
//     </Box>
//   );
// };

// // --- Main Layout ---

// export default function DashboardReplication() {
//   const [mode, setMode] = useState("light");

//   const theme = useMemo(
//     () =>
//       createTheme({
//         palette: {
//           mode,
//           primary: { main: colors[mode].primary },
//           background: { default: colors[mode].bg, paper: colors[mode].paper },
//           text: {
//             primary: colors[mode].textPrimary,
//             secondary: colors[mode].textSecondary,
//           },
//         },
//         typography: {
//           fontFamily: '"Inter", "Poppins", sans-serif',
//           h4: { fontSize: "1.75rem" },
//           h6: { fontSize: "1.1rem", fontWeight: 600 },
//         },
//         components: {
//           MuiPaper: {
//             styleOverrides: {
//               root: {
//                 backgroundImage: "none",
//                 boxShadow:
//                   mode === "light" ? "0px 4px 20px rgba(0,0,0,0.02)" : "none",
//               },
//             },
//           },
//           MuiButton: {
//             styleOverrides: {
//               root: {
//                 textTransform: "none",
//                 borderRadius: 12,
//                 fontWeight: 600,
//               },
//             },
//           },
//         },
//       }),
//     [mode]
//   );

//   return (
//     <ThemeProvider theme={theme}>
//       <CssBaseline />
//       <Box sx={{ display: "flex", minHeight: "100vh" }}>
//         {/* Sidebar */}
//         <Drawer
//           variant="permanent"
//           sx={{
//             width: drawerWidth,
//             flexShrink: 0,
//             "& .MuiDrawer-paper": {
//               width: drawerWidth,
//               boxSizing: "border-box",
//               borderRight: "none",
//               bgcolor:
//                 mode === "light"
//                   ? colors.light.sidebarBg
//                   : colors.dark.sidebarBg,
//               p: 3,
//             },
//           }}
//         >
//           <Box
//             sx={{
//               display: "flex",
//               alignItems: "center",
//               gap: 1.5,
//               mb: 6,
//               px: 1,
//             }}
//           >
//             <Box
//               sx={{
//                 width: 28,
//                 height: 28,
//                 bgcolor: "primary.main",
//                 borderRadius: 1,
//                 transform: "rotate(45deg)",
//               }}
//             />
//             <Typography variant="h5" fontWeight={800} color="textPrimary">
//               Business
//             </Typography>
//           </Box>

//           <List sx={{ gap: 1, display: "flex", flexDirection: "column" }}>
//             {["Analytics", "Products", "Messages", "Customers"].map(
//               (text, i) => (
//                 <ListItem
//                   key={text}
//                   button
//                   sx={{
//                     borderRadius: 3,
//                     bgcolor:
//                       i === 0
//                         ? mode === "light"
//                           ? "#F4F5F7"
//                           : "rgba(255,255,255,0.05)"
//                         : "transparent",
//                     mb: 0.5,
//                   }}
//                 >
//                   <ListItemIcon
//                     sx={{
//                       minWidth: 40,
//                       color: i === 0 ? "text.primary" : "text.secondary",
//                     }}
//                   >
//                     {i === 0 ? (
//                       <DashboardIcon />
//                     ) : i === 1 ? (
//                       <Inventory2Outlined />
//                     ) : i === 2 ? (
//                       <MessageOutlined />
//                     ) : (
//                       <PeopleOutline />
//                     )}
//                   </ListItemIcon>
//                   <ListItemText
//                     primary={text}
//                     primaryTypographyProps={{
//                       fontWeight: i === 0 ? 600 : 400,
//                       color: i === 0 ? "text.primary" : "text.secondary",
//                     }}
//                   />
//                 </ListItem>
//               )
//             )}
//           </List>

//           <Box sx={{ flexGrow: 1 }} />

//           <List>
//             <ListItem button sx={{ borderRadius: 3, color: "text.secondary" }}>
//               <ListItemIcon>
//                 <SettingsOutlined />
//               </ListItemIcon>
//               <ListItemText primary="Settings" />
//             </ListItem>
//             <ListItem button sx={{ borderRadius: 3, color: "text.secondary" }}>
//               <ListItemIcon>
//                 <LogoutOutlined />
//               </ListItemIcon>
//               <ListItemText primary="Sign Out" />
//             </ListItem>
//           </List>

//           {/* Help Card */}
//           <Paper
//             sx={{
//               p: 2,
//               borderRadius: 4,
//               mt: 4,
//               bgcolor: mode === "light" ? "#F4F7FE" : "rgba(255,255,255,0.05)",
//               textAlign: "center",
//               position: "relative",
//               overflow: "visible",
//             }}
//           >
//             <Box
//               component="img"
//               src="https://i.pravatar.cc/150?u=8"
//               sx={{
//                 width: 50,
//                 height: 50,
//                 borderRadius: "50%",
//                 border: "4px solid",
//                 borderColor: "background.paper",
//                 position: "absolute",
//                 top: -25,
//                 left: "50%",
//                 transform: "translateX(-50%)",
//               }}
//             />
//             <Typography variant="body2" sx={{ mt: 3, fontWeight: 600 }}>
//               Need help?
//             </Typography>
//             <Typography
//               variant="caption"
//               display="block"
//               color="textSecondary"
//               sx={{ mb: 2 }}
//             >
//               feel free to contact
//             </Typography>
//             <Button
//               variant="contained"
//               fullWidth
//               size="small"
//               sx={{ bgcolor: "#4C6FFF" }}
//             >
//               Get support
//             </Button>
//           </Paper>
//         </Drawer>

//         {/* Main Content */}
//         <Box component="main" sx={{ flexGrow: 1, p: 4 }}>
//           {/* Header */}
//           <Box
//             display="flex"
//             justifyContent="space-between"
//             alignItems="center"
//             mb={4}
//           >
//             <Typography variant="h4" fontWeight={700}>
//               Analytics
//             </Typography>
//             <Stack direction="row" spacing={2} alignItems="center">
//               <Box
//                 sx={{
//                   bgcolor: "background.paper",
//                   px: 2,
//                   py: 1,
//                   borderRadius: 3,
//                   display: "flex",
//                   alignItems: "center",
//                   gap: 1,
//                   border: "1px solid",
//                   borderColor: "divider",
//                 }}
//               >
//                 <Typography variant="caption" fontWeight={600}>
//                   01.08.2022 - 31.08.2022
//                 </Typography>
//                 <CalendarToday sx={{ fontSize: 16, color: "text.secondary" }} />
//               </Box>
//               <IconButton
//                 onClick={() => setMode(mode === "light" ? "dark" : "light")}
//                 sx={{ bgcolor: "background.paper", borderRadius: 3 }}
//               >
//                 {mode === "light" ? (
//                   <DarkMode fontSize="small" />
//                 ) : (
//                   <WbSunny fontSize="small" />
//                 )}
//               </IconButton>
//               <Avatar
//                 src="https://i.pravatar.cc/150?u=5"
//                 sx={{ width: 40, height: 40, borderRadius: 3 }}
//               />
//               <Typography variant="body2" fontWeight={600}>
//                 Kristi Kamilyova
//               </Typography>
//             </Stack>
//           </Box>

//           {/* Dashboard Grid */}
//           <Grid container spacing={3}>
//             {/* Row 1: Top Stats */}
//             <Grid item xs={12} md={3}>
//               <StatCard
//                 title="Orders"
//                 value="201"
//                 sub="8.2% since last month"
//                 trend="up"
//                 icon={<Inventory2Outlined />}
//               />
//             </Grid>
//             <Grid item xs={12} md={3}>
//               <StatCard
//                 title="Approved"
//                 value="36"
//                 sub="3.4% since last month"
//                 trend="up"
//                 icon={<CheckBoxOutlined />}
//               />
//             </Grid>
//             <Grid item xs={12} md={3}>
//               <StatCard
//                 title="Users"
//                 value="4.890"
//                 sub="62% New"
//                 type="chart"
//               />
//             </Grid>
//             <Grid item xs={12} md={3}>
//               <StatCard
//                 title="Subscriptions"
//                 value="1.201"
//                 sub="70% Paid"
//                 type="chart"
//               />
//             </Grid>

//             {/* Row 2: Middle Stats */}
//             <Grid item xs={12} md={6}>
//               <Grid container spacing={3} height="100%">
//                 <Grid item xs={6}>
//                   <Paper
//                     sx={{
//                       p: 2.5,
//                       borderRadius: 4,
//                       height: "100%",
//                       display: "flex",
//                       flexDirection: "column",
//                       justifyContent: "center",
//                     }}
//                   >
//                     <Box display="flex" justifyContent="space-between">
//                       <Typography variant="body2" color="textSecondary">
//                         Month total
//                       </Typography>
//                       <Typography variant="body2" color="textSecondary">
//                         $
//                       </Typography>
//                     </Box>
//                     <Typography variant="h4" fontWeight={700} sx={{ my: 1 }}>
//                       25410
//                     </Typography>
//                     <Typography
//                       variant="caption"
//                       color="error.main"
//                       sx={{ display: "flex", alignItems: "center" }}
//                     >
//                       <ArrowDownward fontSize="inherit" /> 0.2%{" "}
//                       <span
//                         style={{
//                           color: colors[mode].textSecondary,
//                           marginLeft: 4,
//                         }}
//                       >
//                         since last month
//                       </span>
//                     </Typography>
//                   </Paper>
//                 </Grid>
//                 <Grid item xs={6}>
//                   <Paper
//                     sx={{
//                       p: 2.5,
//                       borderRadius: 4,
//                       height: "100%",
//                       display: "flex",
//                       flexDirection: "column",
//                       justifyContent: "center",
//                     }}
//                   >
//                     <Box display="flex" justifyContent="space-between">
//                       <Typography variant="body2" color="textSecondary">
//                         Revenue
//                       </Typography>
//                       <AccountBalanceWalletOutlined
//                         fontSize="small"
//                         color="disabled"
//                       />
//                     </Box>
//                     <Typography variant="h4" fontWeight={700} sx={{ my: 1 }}>
//                       1352
//                     </Typography>
//                     <Typography
//                       variant="caption"
//                       color="error.main"
//                       sx={{ display: "flex", alignItems: "center" }}
//                     >
//                       <ArrowDownward fontSize="inherit" /> 1.2%{" "}
//                       <span
//                         style={{
//                           color: colors[mode].textSecondary,
//                           marginLeft: 4,
//                         }}
//                       >
//                         since last month
//                       </span>
//                     </Typography>
//                   </Paper>
//                 </Grid>
//               </Grid>
//             </Grid>

//             <Grid item xs={12} md={3}>
//               <Paper
//                 sx={{
//                   p: 2.5,
//                   borderRadius: 4,
//                   height: "100%",
//                   position: "relative",
//                 }}
//               >
//                 <Box
//                   position="absolute"
//                   top={20}
//                   right={20}
//                   sx={{ width: 40, height: 40 }}
//                 >
//                   {/* Mini radial chart mock */}
//                   <Box
//                     sx={{
//                       border: "3px solid #E0E0E0",
//                       borderTopColor: "#A855F7",
//                       borderRadius: "50%",
//                       width: "100%",
//                       height: "100%",
//                       transform: "rotate(45deg)",
//                     }}
//                   />
//                   <Typography
//                     variant="caption"
//                     sx={{
//                       position: "absolute",
//                       top: 10,
//                       left: 8,
//                       fontSize: 10,
//                     }}
//                   >
//                     +15%
//                   </Typography>
//                 </Box>
//                 <DescriptionOutlined
//                   sx={{ fontSize: 30, color: "text.secondary", mb: 2 }}
//                 />
//                 <Typography variant="body2" color="textSecondary">
//                   Paid Invoices
//                 </Typography>
//                 <Typography variant="h5" fontWeight={700} sx={{ mt: 1 }}>
//                   $30256.23
//                 </Typography>
//                 <Typography variant="caption" color="textSecondary">
//                   Current Financial Year
//                 </Typography>
//               </Paper>
//             </Grid>

//             <Grid item xs={12} md={3}>
//               <Paper
//                 sx={{
//                   p: 2.5,
//                   borderRadius: 4,
//                   height: "100%",
//                   position: "relative",
//                 }}
//               >
//                 <Box
//                   position="absolute"
//                   top={20}
//                   right={20}
//                   sx={{ width: 40, height: 40 }}
//                 >
//                   <Box
//                     sx={{
//                       border: "3px solid #E0E0E0",
//                       borderTopColor: "#2ED47A",
//                       borderRadius: "50%",
//                       width: "100%",
//                       height: "100%",
//                       transform: "rotate(45deg)",
//                     }}
//                   />
//                   <Typography
//                     variant="caption"
//                     sx={{
//                       position: "absolute",
//                       top: 10,
//                       left: 8,
//                       fontSize: 10,
//                     }}
//                   >
//                     +50%
//                   </Typography>
//                 </Box>
//                 <AccountBalanceWalletOutlined
//                   sx={{ fontSize: 30, color: "text.secondary", mb: 2 }}
//                 />
//                 <Typography variant="body2" color="textSecondary">
//                   Funds received
//                 </Typography>
//                 <Typography variant="h5" fontWeight={700} sx={{ mt: 1 }}>
//                   $150256.23
//                 </Typography>
//                 <Typography variant="caption" color="textSecondary">
//                   Current Financial Year
//                 </Typography>
//               </Paper>
//             </Grid>

//             {/* Row 3: Charts & Table */}
//             <Grid item xs={12} md={8}>
//               <Paper sx={{ p: 3, borderRadius: 4, height: 400 }}>
//                 <Box display="flex" justifyContent="space-between" mb={2}>
//                   <Typography variant="h6">Sales dynamics</Typography>
//                   <Box display="flex" alignItems="center" gap={1}>
//                     <Typography variant="caption" fontWeight={600}>
//                       2021
//                     </Typography>
//                     <ArrowDownward fontSize="small" />
//                   </Box>
//                 </Box>
//                 <ResponsiveContainer width="100%" height="85%">
//                   <BarChart data={salesData} barSize={8}>
//                     <XAxis
//                       dataKey="name"
//                       axisLine={false}
//                       tickLine={false}
//                       tick={{ fontSize: 10, fill: colors[mode].textSecondary }}
//                       interval={0}
//                     />
//                     <YAxis
//                       axisLine={false}
//                       tickLine={false}
//                       tick={{ fontSize: 10, fill: colors[mode].textSecondary }}
//                     />
//                     <Tooltip
//                       cursor={{ fill: "transparent" }}
//                       contentStyle={{
//                         borderRadius: 10,
//                         border: "none",
//                         boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
//                       }}
//                     />
//                     <Bar dataKey="val" fill="#4C6FFF" radius={[4, 4, 4, 4]} />
//                   </BarChart>
//                 </ResponsiveContainer>
//               </Paper>
//             </Grid>

//             <Grid item xs={12} md={4}>
//               <Paper
//                 sx={{ p: 3, borderRadius: 4, height: 400, overflow: "hidden" }}
//               >
//                 <Box display="flex" justifyContent="space-between" mb={2}>
//                   <Typography variant="h6">Customer order</Typography>
//                   <MoreHoriz fontSize="small" color="action" />
//                 </Box>
//                 <TableContainer sx={{ maxHeight: 320 }}>
//                   <Table size="small" stickyHeader>
//                     <TableHead>
//                       <TableRow>
//                         <TableCell
//                           sx={{ color: "text.secondary", border: 0, pl: 0 }}
//                         >
//                           Profile
//                         </TableCell>
//                         <TableCell sx={{ color: "text.secondary", border: 0 }}>
//                           City
//                         </TableCell>
//                         <TableCell sx={{ color: "text.secondary", border: 0 }}>
//                           Date
//                         </TableCell>
//                         <TableCell sx={{ color: "text.secondary", border: 0 }}>
//                           Status
//                         </TableCell>
//                       </TableRow>
//                     </TableHead>
//                     <TableBody>
//                       {orders.map((row) => (
//                         <TableRow key={row.id}>
//                           <TableCell sx={{ border: 0, pl: 0 }}>
//                             <Stack
//                               direction="row"
//                               spacing={1}
//                               alignItems="center"
//                             >
//                               <Avatar
//                                 src={row.img}
//                                 sx={{ width: 24, height: 24 }}
//                               />
//                               <Typography variant="caption" fontWeight={600}>
//                                 {row.name}
//                               </Typography>
//                             </Stack>
//                           </TableCell>
//                           <TableCell sx={{ border: 0 }}>
//                             <Typography variant="caption" color="textSecondary">
//                               {row.city}
//                             </Typography>
//                           </TableCell>
//                           <TableCell sx={{ border: 0 }}>
//                             <Typography variant="caption" color="textSecondary">
//                               {row.date}
//                             </Typography>
//                           </TableCell>
//                           <TableCell sx={{ border: 0 }}>
//                             <StatusPill status={row.status} />
//                           </TableCell>
//                         </TableRow>
//                       ))}
//                     </TableBody>
//                   </Table>
//                 </TableContainer>
//               </Paper>
//             </Grid>

//             {/* Row 4: Bottom Line Chart */}
//             <Grid item xs={12}>
//               <Paper sx={{ p: 3, borderRadius: 4, height: 300 }}>
//                 <Box display="flex" justifyContent="space-between" mb={2}>
//                   <Typography variant="h6">Overall User Activity</Typography>
//                   <Box display="flex" alignItems="center" gap={1}>
//                     <Typography variant="caption" fontWeight={600}>
//                       2021
//                     </Typography>
//                     <ArrowDownward fontSize="small" />
//                   </Box>
//                 </Box>
//                 <ResponsiveContainer width="100%" height="80%">
//                   <LineChart data={activityData}>
//                     <XAxis
//                       dataKey="name"
//                       axisLine={false}
//                       tickLine={false}
//                       tick={{ fontSize: 10, fill: "transparent" }}
//                     />
//                     <Tooltip />
//                     <Line
//                       type="monotone"
//                       dataKey="val"
//                       stroke="#A855F7"
//                       strokeWidth={3}
//                       dot={false}
//                     />
//                   </LineChart>
//                 </ResponsiveContainer>
//               </Paper>
//             </Grid>
//           </Grid>
//         </Box>
//       </Box>
//     </ThemeProvider>
//   );
// }
