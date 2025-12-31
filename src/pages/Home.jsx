import { Typography } from "@mui/material";
import CarouselComponent from "../components/CarouselComponent";

export default function Home() {
  return (
    <>
      <Typography variant="h4" align="center" sx={{ mt: 4 }}>
        Home Page
      </Typography>

      <CarouselComponent />
    </>
  );
}
