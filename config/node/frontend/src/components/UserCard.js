import * as React from 'react';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';

export default function OutlinedCard({ id, name, location, posts }) {
  return (
    <Box sx={{ minWidth: 275 }}>
      <Card variant="outlined">
        <CardContent>
          <Typography gutterBottom sx={{ color: 'text.secondary', fontSize: 14 }}>
            Użytkownik #{id}
          </Typography>
          <Typography variant="h5" component="div">
            {name}
          </Typography>
          <Typography sx={{ color: 'text.secondary', mb: 1.5 }}>
            {location}
          </Typography>
          <Typography variant="body2">
            Liczba postów: {posts}
          </Typography>
        </CardContent>
      </Card>
    </Box>
  );
}