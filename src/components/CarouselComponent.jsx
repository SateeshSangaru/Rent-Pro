import Slider from "react-slick";
import { Paper, Button, Box } from "@mui/material";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

// Import your images
import slider1 from "../assets/images/sliders/slider1.jpg";
import slider2 from "../assets/images/sliders/slider2.jpg";
import slider3 from "../assets/images/sliders/slider3.jpg";
import slider4 from "../assets/images/sliders/slider4.jpg";
// Add more imports as needed

export default function CarouselComponent() {
  const items = [
    {
      name: "Home Rentals",
      description: "Probably the most random thing you have ever seen!",
      image: slider1
    },
    {
      name: "Car Rentals",
      description: "Hello World!",
      image: slider2
    },
    {
      name: "Villa Rentals",
      description: "Hello World!",
      image: slider3
    },
    {
      name: "Villa Rentals",
      description: "Hello World!",
      image: slider4
    },
  ];

  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000
  };

  return (
    <Box sx={{ width: '100%', overflow: 'hidden', marginTop:'10px' }}>
      <Slider {...settings}>
        {items.map((item, i) => (
          <Item key={i} item={item} />
        ))}
      </Slider>
    </Box>
  );
}

function Item({ item }) {
  return (
    <Paper 
      sx={{ 
        position: 'relative',
        height: '400px',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        textAlign: 'center',
        backgroundImage: `url(${item.image})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        color: 'white',
        '&::before': {
          content: '""',
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(0, 0, 0, 0.4)', // Dark overlay for text readability
          zIndex: 1
        }
      }}
    >
      <Box sx={{ position: 'relative', zIndex: 2, p: 3 }}>
        <h2>{item.name}</h2>
        <p>{item.description}</p>
        <Button variant="contained" sx={{ mt: 2 }}>Check it out!</Button>
      </Box>
    </Paper>
  );
}