import React from "react";
import Navbar from "./navbar";
import Footer from "./footer";
import { MdLocationSearching } from "react-icons/md";

const Interior = () => {
  const images = [
    {
      id: 1,
      img: "interior1.jpg",
    },
    {
      id: 2,
      img: "interior2.jpg",
    },
    {
      id: 3,
      img: "interior3.jpg",
    },
    {
      id: 4,
      img: "interior4.jpg",
    },
    {
      id: 5,
      img: "interior5.jpg",
    },
    {
      id: 6,
      img: "interior6.jpg",
    },
    {
      id: 7,
      img: "interior7.jpg",
    },
    {
      id: 8,
      img: "interior8.jpg",
    },
    {
      id: 9,
      img: "interior9.jpg",
    },
    {
      id: 10,
      img: "interior10.jpg",
    },
    {
      id: 11,
      img: "interior11.jpg",
    },
    {
      id: 12,
      img: "interior12.jpg",
    },
    {
      id: 13,
      img: "interior13.jpg",
    },
    {
      id: 14,
      img: "interior14.jpg",
    },
    {
      id: 15,
      img: "interior15.jpg",
    },
    {
      id: 16,
      img: "interior16.jpg",
    },
    {
      id: 17,
      img: "interior17.jpg",
    },
    {
      id: 18,
      img: "interior18.jpg",
    },
    {
      id: 19,
      img: "interior19.jpg",
    },
    {
      id: 20,
      img: "interior20.jpg",
    },
    {
      id: 21,
      img: "interior21.jpg",
    },
    {
      id: 22,
      img: "interior22.jpg",
    },
    {
      id: 23,
      img: "interior23.jpg",
    },
    {
      id: 24,
      img: "interior24.jpg",
    },
  ];

  return (
    <>
      <Navbar />
      <div>
        <div id="banner">
          <img src={require("./images/bannerinterior.png")} alt="" id="img1" />
        </div>
      </div>
      <br />
      <br />
      <div
        style={{ textAlign: "center", fontSize: "30px", fontFamily: "cursive" }}
      >
        We Provide Home Interior
      </div>
      <br />
      <br />
      <div id="interiorparent">
        <div id="interior-container">
          {images.map((item , i)=>{
            let {id , img} = item;

            return(
              <div class="gallery" key={i}>
            <div class="img-box">
              <img src={require(`./images/${img}`)} alt="" />
              <div class="overlay">
                <span class="icon"><MdLocationSearching /></span>
              </div>
            </div>
          </div>
            )
          })}
        </div>
      </div>
      <br />
      <br />
      <Footer />
    </>
  );
};

export default Interior;
