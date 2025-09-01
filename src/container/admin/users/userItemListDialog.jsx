import React from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Typography,
  Box,
  Chip
} from '@mui/material';

  const ItemListDialog = ({ open, onClose, items, orderId }) => {
  if (!items || items.length === 0) {
    return null;
  }

  const calculateSubtotal = () => {
    return items.reduce((total, item) => total + (item.price * item.qty), 0);
  };

  return (
    <Dialog 
      open={open} 
      onClose={onClose} 
      maxWidth="md" 
      fullWidth
      PaperProps={{
        sx: { borderRadius: '16px' }
      }}
    >
      <DialogTitle>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <Typography variant="h6" sx={{ fontWeight: '600' }}>
            Order Items
          </Typography>
          <Chip 
            label={`Order #${orderId}`} 
            color="primary" 
            size="small"
            sx={{ fontWeight: '500' }}
          />
        </Box>
      </DialogTitle>
      
      <DialogContent>
        <TableContainer component={Paper} elevation={0} sx={{ border: '1px solid #e0e0e0' }}>
          <Table>
            <TableHead>
              <TableRow sx={{ backgroundColor: '#f5f5f5' }}>
                <TableCell sx={{ fontWeight: '600', fontSize: '14px' }}>
                  Item Name
                </TableCell>
                <TableCell align="center" sx={{ fontWeight: '600', fontSize: '14px' }}>
                  Quantity
                </TableCell>
                <TableCell align="center" sx={{ fontWeight: '600', fontSize: '14px' }}>
                  Unit Price
                </TableCell>
                <TableCell align="center" sx={{ fontWeight: '600', fontSize: '14px' }}>
                  Total
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {items.map((item, index) => (
                <TableRow key={index} hover>
                  <TableCell sx={{ fontSize: '14px', fontWeight: '500' }}>
                    {item.name}
                  </TableCell>
                  <TableCell align="center" sx={{ fontSize: '14px' }}>
                    {item.qty}
                  </TableCell>
                  <TableCell align="center" sx={{ fontSize: '14px' }}>
                    £{item.price.toFixed(2)}
                  </TableCell>
                  <TableCell align="center" sx={{ fontSize: '14px', fontWeight: '500' }}>
                    £{(item.price * item.qty).toFixed(2)}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
        
        <Box sx={{ mt: 2, p: 2, backgroundColor: '#f8f9fa', borderRadius: '8px' }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Typography variant="h6" sx={{ fontWeight: '600' }}>
              Subtotal:
            </Typography>
            <Typography variant="h6" sx={{ fontWeight: '600', color: 'primary.main' }}>
              £{calculateSubtotal().toFixed(2)}
            </Typography>
          </Box>
        </Box>
      </DialogContent>
      
      <DialogActions sx={{ p: 3 }}>
        <Button 
          onClick={onClose} 
          variant="outlined"
          sx={{ 
            borderRadius: '8px',
            textTransform: 'none',
            fontWeight: '500'
          }}
        >
          Close
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default ItemListDialog;
