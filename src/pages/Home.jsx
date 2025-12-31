import { Container, Box } from "@mui/material";
import CarouselComponent from "../components/CarouselComponent";
import HomeComponent from "../components/HomeComponent";

export default function Home() {
  return (
    <Box sx={{ width: '100%' }}>
      {/* Full-width carousel */}
      <CarouselComponent />
      
      {/* Content section - you can customize spacing and width */}
      <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
        {/* Add your other content here */}
        <HomeComponent/>
      </Container>
    </Box>
  );
}