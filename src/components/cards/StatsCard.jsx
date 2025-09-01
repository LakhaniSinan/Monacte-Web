import React from 'react';
import { Card, CardContent, Typography, Box, Avatar } from '@mui/material';
import { 
  People as PeopleIcon,
  Restaurant as RestaurantIcon,
  DeliveryDining as DeliveryIcon,
  DriveEta as DriverIcon,
  ShoppingCart as OrdersIcon,
  AttachMoney as MoneyIcon,
  TrendingUp as TrendingIcon
} from '@mui/icons-material';

const StatsCard = ({ title, value, icon, color = '#1976d2', bgColor = '#f5f5f5' }) => {
  // Icon mapping
  const iconMap = {
    users: <PeopleIcon sx={{ fontSize: 40 }} />,
    restaurants: <RestaurantIcon sx={{ fontSize: 40 }} />,
    delivery: <DeliveryIcon sx={{ fontSize: 40 }} />,
    drivers: <DriverIcon sx={{ fontSize: 40 }} />,
    orders: <OrdersIcon sx={{ fontSize: 40 }} />,
    earnings: <MoneyIcon sx={{ fontSize: 40 }} />,
    total: <TrendingIcon sx={{ fontSize: 40 }} />
  };

  // Get icon based on title
  const getIcon = () => {
    if (icon) return icon;
    if (title.toLowerCase().includes('user')) return iconMap.users;
    if (title.toLowerCase().includes('restaurant')) return iconMap.restaurants;
    if (title.toLowerCase().includes('delivery')) return iconMap.delivery;
    if (title.toLowerCase().includes('driver')) return iconMap.drivers;
    if (title.toLowerCase().includes('order')) return iconMap.orders;
    if (title.toLowerCase().includes('earning')) return iconMap.earnings;
    return iconMap.total;
  };

  return (
    <Card 
      sx={{ 
        height: '100%',
        borderRadius: 3,
        boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
        transition: 'all 0.3s ease',
        '&:hover': {
          transform: 'translateY(-5px)',
          boxShadow: '0 8px 30px rgba(0,0,0,0.15)',
        }
      }}
    >
      <CardContent sx={{ p: 3 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
          <Avatar 
            sx={{ 
              bgcolor: color,
              mr: 2,
              width: 60,
              height: 60,
              boxShadow: `0 4px 15px ${color}40`
            }}
          >
            {getIcon()}
          </Avatar>
          <Box sx={{ flex: 1 }}>
            <Typography 
              variant="h6" 
              sx={{ 
                fontWeight: 600,
                color: 'text.secondary',
                fontSize: '0.9rem',
                textTransform: 'uppercase',
                letterSpacing: 0.5
              }}
            >
              {title}
            </Typography>
            <Typography 
              variant="h4" 
              sx={{ 
                fontWeight: 'bold',
                color: 'text.primary',
                mt: 0.5
              }}
            >
              {value}
            </Typography>
          </Box>
        </Box>
        
        {/* Progress indicator */}
        <Box 
          sx={{ 
            height: 4,
            bgcolor: bgColor,
            borderRadius: 2,
            overflow: 'hidden',
            position: 'relative'
          }}
        >
          <Box 
            sx={{ 
              height: '100%',
              width: '70%',
              bgcolor: color,
              borderRadius: 2,
              animation: 'pulse 2s infinite'
            }}
          />
        </Box>
      </CardContent>
    </Card>
  );
};

export default StatsCard;
