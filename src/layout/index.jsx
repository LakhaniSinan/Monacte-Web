import * as React from "react";
import {
  Box,
  Drawer,
  AppBar,
  CssBaseline,
  Toolbar,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  IconButton,
  Avatar,
  Menu,
  MenuItem,
  useTheme,
  useMediaQuery,
  Typography,
  Divider,
  Stack,
} from "@mui/material";
import {
  Menu as MenuIcon,
  User,
  Settings,
  LogOut,
  Settings2,
  Bell,
  LogOutIcon,
} from "lucide-react";

import { useLocation, useNavigate } from "react-router-dom";
import { ADMIN_ROUTES, RESTAURANT_ROUTES } from "../routes";
import logo from "../assets/logo-app.png";
import useUserStore from "../zustand/useUserStore";
import NotificationBell from "./notifcation";

const drawerWidth = 220;

export default function MainLayout({ children }) {
  const menuItemStyles = {
    borderRadius: 2,
    my: 0.5,
    px: 2,
    color: "text.primary",
    "&:hover": {
      bgcolor: "primary.light",
      color: "primary.contrastText",
    },
    transition: "all 0.3s ease",
  };

  const logoutItemStyles = {
    ...menuItemStyles,
    color: "error.main",
    "&:hover": {
      bgcolor: "error.light",
      color: "error.contrastText",
    },
  };

  const navigate = useNavigate();
  const location = useLocation();
  const { user, clearUserData } = useUserStore();
  const [anchorEl, setAnchorEl] = React.useState(null);
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  const handleAvatarClick = (event) => setAnchorEl(event.currentTarget);
  const handleClose = () => setAnchorEl(null);

  const handleLogout = () => {
    navigate("/login");
    handleClose();
    clearUserData();
  };

  const handleNavigation = (path) => {
    navigate(path);
    if (isMobile) {
      setMobileOpen(false);
    }
  };

  const toggleDrawer = () => {
    setMobileOpen(!mobileOpen);
  };

  const isRouteActive = (routePath) => {
    // Handle exact matches
    if (location.pathname === routePath) return true;

    // Handle root path special case
    if (routePath === "/" && location.pathname === "/") return true;

    // Handle nested routes (e.g., if we're on /users/123, /users should be active)
    if (routePath !== "/" && location.pathname.startsWith(routePath))
      return true;

    // Handle wildcard routes
    if (routePath.includes("*")) {
      const basePath = routePath.split("*")[0];
      if (location.pathname.startsWith(basePath)) return true;
    }

    return false;
  };

  const drawerContent = (
    <Box sx={{ overflow: "auto", p: 2 }}>
      <Box
        display="flex"
        alignItems="center"
        gap={2}
        sx={{ width: "100%", justifyContent: "center" }}
        zIndex={9999}
        borderBottom={"1px solid #e2e8f0"}
        pb={2}
      >
        {isMobile && (
          <IconButton
            color="inherit"
            edge="start"
            onClick={toggleDrawer}
            sx={{ color: "#000" }}
          >
            <MenuIcon />
          </IconButton>
        )}

        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: isMobile ? 1 : 2,
          }}
        >
          <img src={logo} alt="logo" width={150} />
        </Box>
      </Box>

      <List sx={{ mt: 3 }}>
        {(user.role === "admin" ? ADMIN_ROUTES : RESTAURANT_ROUTES).map(
          (route) => {
            if (route.isHideMenu) return null;
            if (route.name === "") return null;

            const isActive = isRouteActive(route.path);
            return (
              <ListItem key={route.id} disablePadding sx={{ mb: 0.5 }}>
                <ListItemButton
                  onClick={() => handleNavigation(route.path)}
                  sx={{
                    backgroundColor: isActive ? "primary.main" : "transparent",
                    color: isActive ? "black" : "black",
                    borderRadius: "12px",
                    py: 1,
                    "&:hover": {
                      backgroundColor: isActive
                        ? "primary.dark"
                        : "action.hover",
                      transform: "translateX(4px)",
                    },
                    transition: "all 0.3s ease",
                  }}
                >
                  <ListItemIcon sx={{ minWidth: "30px" }}>
                    {isActive ? route.activeIcon : route.inActiveIcon}
                  </ListItemIcon>
                  <ListItemText
                    primary={route.name}
                    sx={{
                      "& .MuiTypography-root": {
                        fontWeight: isActive ? 600 : 400,
                        fontSize: "12px",
                        color: "#000",
                      },
                    }}
                  />
                </ListItemButton>
              </ListItem>
            );
          }
        )}
      </List>
    </Box>
  );

  return (
    <Box sx={{ display: "flex" }}>
      <CssBaseline />

      <AppBar
        position="fixed"
        elevation={0}
        sx={{
          // zIndex: (theme) => theme.zIndex.drawer + 1,
          backgroundColor: "transparent",
          boxShadow: "none",
        }}
      >
        <Toolbar
          sx={{
            display: "flex",
            justifyContent: "flex-end",
            alignItems: "center",
            px: 2,
            minHeight: "70px",
          }}
        >
          <Box
            sx={{
              display: "flex",
              justifyContent: "flex-end",
              alignItems: "center",
              gap: 3,
              cursor: "pointer",
            }}
          >
            <Box display={"flex"} gap={1}>
              <IconButton
                sx={{
                  backgroundColor: "#fff",
                  boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
                }}
                onClick={() => handleNavigation("/settings")}
              >
                <Settings2 size={20} color="gray" />
              </IconButton>
              <IconButton
                sx={{
                  backgroundColor: "#fff",
                  boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
                }}
                onClick={handleLogout}
              >
                <LogOutIcon size={20} color="gray" />
              </IconButton>

              <NotificationBell />
            </Box>
            <Box
              sx={{
                display: "flex",
                justifyContent: "flex-end",
                alignItems: "center",
                gap: 2,
                cursor: "pointer",
                backgroundColor: "primary.maintwo",
                borderRadius: "8px",
                padding: "4px",
                color: "white",
                width: "180px",
              }}
              onClick={handleAvatarClick}
            >
              <Typography
                variant="body1"
                sx={{
                  fontWeight: 500,
                  color: "white",
                  fontSize: "14px",
                  cursor: "pointer",
                }}
              >
                Hello John Doe
              </Typography>
              <Avatar
                sx={{
                  cursor: "pointer",
                  width: 40,
                  height: 40,
                  border: "2px solid white",
                  "&:hover": {
                    border: "2px solid #e2e8f0",
                  },
                }}
                src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"
                alt="Samuel"
              >
                <User size={20} />
              </Avatar>
            </Box>
          </Box>
          <Menu
            anchorEl={anchorEl}
            open={Boolean(anchorEl)}
            onClose={handleClose}
            anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
            transformOrigin={{ vertical: "top", horizontal: "right" }}
            PaperProps={{
              sx: {
                borderRadius: 3,
                minWidth: 220,
                boxShadow:
                  "0px 10px 20px rgba(0, 0, 0, 0.12), 0px 3px 6px rgba(0, 0, 0, 0.08)",
                bgcolor: "background.paper",
                p: 1,
              },
            }}
          >
            <MenuItem
              onClick={() => {
                handleNavigation("/settings");
                handleClose();
              }}
              sx={menuItemStyles}
            >
              <ListItemIcon>
                <Settings fontSize="small" />
              </ListItemIcon>
              Settings
            </MenuItem>

            <Divider sx={{ my: 1 }} />

            <MenuItem onClick={handleLogout} sx={logoutItemStyles}>
              <ListItemIcon>
                <LogOut fontSize="small" />
              </ListItemIcon>
              Logout
            </MenuItem>
          </Menu>
        </Toolbar>
      </AppBar>

      {isMobile ? (
        <Drawer
          variant="temporary"
          open={mobileOpen}
          zIndex={1000}
          onClose={toggleDrawer}
          ModalProps={{ keepMounted: true }}
          sx={{
            [`& .MuiDrawer-paper`]: {
              width: drawerWidth,
              boxSizing: "border-box",
              backgroundColor: "#fff",
              borderRight: "1px solid #E1E7EF",
            },
          }}
        >
          {drawerContent}
        </Drawer>
      ) : (
        <Drawer
          variant="permanent"
          sx={{
            width: drawerWidth,
            zIndex: 9999,
            flexShrink: 0,
            [`& .MuiDrawer-paper`]: {
              width: drawerWidth,
              boxSizing: "border-box",
              backgroundColor: "#fff",
              borderRight: "1px solid #E1E7EF",
            },
          }}
        >
          {drawerContent}
        </Drawer>
      )}

      <Box
        component="main"
        sx={{
          flexGrow: 1,
          p: { xs: 2, md: 3 },
          backgroundColor: "#F4F4F4",
          minHeight: "100vh",
          overflow: "auto",
          width: "100%",
        }}
      >
        <Toolbar sx={{ minHeight: "70px" }} />
        {children}
      </Box>
    </Box>
  );
}
