import Carousel from 'react-bootstrap/Carousel';

function DarkVariantExample() {
  return (
    <Carousel data-bs-theme="dark" controls={false}>
      <Carousel.Item id='sliderimg'>
        <img
          className="d-block w-100"
          src={(require("./images/slider1.webp"))}
          alt="" id='img1'
        />
        <Carousel.Caption>
        </Carousel.Caption>
      </Carousel.Item>
      <Carousel.Item id='sliderimg'>
        <img
          className="d-block w-100"
          src={(require("./images/slider2.webp"))}
          alt="" id='img1'
        />
        <Carousel.Caption>
        </Carousel.Caption>
      </Carousel.Item>
      <Carousel.Item id='sliderimg'>
        <img
          className="d-block w-100"
          src={(require("./images/slider3.jpg"))}
          alt="Third slide" id='img1'
        />
        <Carousel.Caption>
        </Carousel.Caption>
      </Carousel.Item>
    </Carousel>
  );
}

export default DarkVariantExample;