import Slider from "react-slick";
import { Paper, Button } from "@mui/material";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

export default function CarouselComponent() {
  const items = [
    {
      name: "Random Name #1",
      description: "Probably the most random thing you have ever seen!"
    },
    {
      name: "Random Name #2",
      description: "Hello World!"
    }
  ];

  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true
  };

  return (
    <Slider {...settings}>
      {items.map((item, i) => (
        <Item key={i} item={item} />
      ))}
    </Slider>
  );
}

function Item({ item }) {
  return (
    <Paper sx={{ p: 3 }}>
      <h2>{item.name}</h2>
      <p>{item.description}</p>
      <Button variant="contained">Check it out!</Button>
    </Paper>
  );
}