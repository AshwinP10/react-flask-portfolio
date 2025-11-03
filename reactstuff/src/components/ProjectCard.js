import React, { useState } from "react";
import { Card, CardContent, Typography, Button, Box, TextField, Grid } from "@mui/material";
import { Build } from "@mui/icons-material";

function ProjectCard({ id, name, description, hardwareCheckedOut, joined, onToggleJoin, onHardwareCheckIn, onHardwareCheckOut }) {
  const [checkInQty, setCheckInQty] = useState(1);
  const [checkOutQty, setCheckOutQty] = useState(1);

  const handleCheckIn = () => {
    if (checkInQty > 0) {
      onHardwareCheckIn(parseInt(checkInQty));
    }
  };

  const handleCheckOut = () => {
    if (checkOutQty > 0) {
      onHardwareCheckOut(parseInt(checkOutQty));
    }
  };

  return (
    <Card sx={{ 
      minHeight: 400, 
      display: "flex", 
      flexDirection: "column", 
      justifyContent: "space-between",
      transition: 'transform 0.2s, box-shadow 0.2s',
      '&:hover': {
        transform: 'translateY(-2px)',
        boxShadow: 3
      }
    }}>
      <CardContent sx={{ flexGrow: 1 }}>
        {/* Project name */}
        <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold' }}>
          {name}
        </Typography>
        
        {/* Description */}
        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
          {description}
        </Typography>
        
        {/* Hardware status */}
        <Box sx={{ mb: 2, p: 2, bgcolor: 'grey.50', borderRadius: 1 }}>
          <Typography variant="subtitle2" sx={{ display: 'flex', alignItems: 'center', gap: 0.5, mb: 1 }}>
            <Build fontSize="small" />
            Hardware Status:
          </Typography>
          <Typography variant="body2" color="primary">
            {hardwareCheckedOut} units checked out
          </Typography>
        </Box>

        {/* Hardware Management - only show if joined */}
        {joined && (
          <Box sx={{ mb: 2 }}>
            <Typography variant="subtitle2" gutterBottom>
              Hardware Management:
            </Typography>
            <Grid container spacing={1} sx={{ mb: 1 }}>
              <Grid item xs={6}>
                <TextField
                  size="small"
                  type="number"
                  label="Check In Qty"
                  value={checkInQty}
                  onChange={(e) => setCheckInQty(e.target.value)}
                  inputProps={{ min: 1 }}
                  fullWidth
                />
              </Grid>
              <Grid item xs={6}>
                <Button
                  size="small"
                  variant="outlined"
                  onClick={handleCheckIn}
                  fullWidth
                  disabled={hardwareCheckedOut === 0}
                >
                  Check In
                </Button>
              </Grid>
            </Grid>
            <Grid container spacing={1}>
              <Grid item xs={6}>
                <TextField
                  size="small"
                  type="number"
                  label="Check Out Qty"
                  value={checkOutQty}
                  onChange={(e) => setCheckOutQty(e.target.value)}
                  inputProps={{ min: 1 }}
                  fullWidth
                />
              </Grid>
              <Grid item xs={6}>
                <Button
                  size="small"
                  variant="outlined"
                  onClick={handleCheckOut}
                  fullWidth
                >
                  Check Out
                </Button>
              </Grid>
            </Grid>
          </Box>
        )}
      </CardContent>
      
      {/* Join/Leave button */}
      <Box sx={{ p: 2, pt: 0 }}>
        <Button
          fullWidth
          variant={joined ? "outlined" : "contained"}
          color={joined ? "secondary" : "primary"}
          onClick={onToggleJoin}
          sx={{ 
            py: 1.5,
            fontWeight: 'bold'
          }}
        >
          {joined ? "Leave Project" : "Join Project"}
        </Button>
      </Box>
    </Card>
  );
}

export default ProjectCard;
