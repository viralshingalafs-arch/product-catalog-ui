import { Container, Typography, Box } from '@mui/material';
import ProductList from './components/ProductList';

function App() {
  return (
    <Box sx={{ py: 4 }}>
      <Container maxWidth="md">
        <Typography variant="h4" component="h1" gutterBottom align="center">
          Product Catalog
        </Typography>
        <ProductList />
      </Container>
    </Box>
  );
}

export default App;
