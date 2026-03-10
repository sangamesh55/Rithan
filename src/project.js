import React, { useState } from "react";
import Footer from "./footer";
import Navbar from "./navbar";
import { FaLocationDot } from "react-icons/fa6";

const Project = () => {
  const [activeTab, setactiveTab] = useState("ongoing");

  const projects = [
    {
      id: 1,
      title: "SMART Airavata Residency* 1.35Cr",
      location: "Thillai Nagar",
      status: "ongoing",
      img: "ongoing1.webp",
    },
    {
      id: 2,
      title: "SMART Kalpaka Vriksha* 79Lak",
      location: "Cheran Nagar",
      img: "ongoing2.jpg",
      status: "ongoing",
    },
    {
      id: 3,
      title: "Indraprastha Residency* Lak",
      location: "Mahalingapuram",
      img: "ongoing3.jpg",
      status: "ongoing",
    },
    {
      id: 4,
      title: "SMART Brand Residency* 1.55Cr",
      location: "Achipatti",
      img: "completed3.jpg",
      status: "ongoing",
    },
    {
      id: 5,
      title: "Budget House* 55Lak",
      location: "POllachi",
      img: "completed1.jpg",
      status: "completed",
    },
    {
      id: 6,
      title: "Individual Villas* 1.85Cr",
      location: "Near PKD School",
      img: "completed2.jpg",
      status: "completed",
    },
    {
      id: 7,
      title: "1730Sq Ft Building* 69Lak",
      location: "Cheran Nagar",
      img: "completed3.jpg",
      status: "completed",
    },
    {
      id: 8,
      title: "3BHK Furnished House* 48Lak",
      location: "Thillai Nagar",
      img: "completed4.jpg",
      status: "completed",
    },
    {
      id: 9,
      title: "3BHK Luxury Villas* 55Lak",
      location: "CTC Medu",
      img: "completed5.jpg",
      status: "completed",
    },
    {
      id: 10,
      title: "Amrita Villas* 95Lak",
      location: "Kinathukadavu",
      img: "completed6.jpg",
      status: "completed",
    },
    {
      id: 11,
      title: "Raja Rajeswari Villa* 1.32Cr",
      location: "Mahalingapuram",
      img: "completed2.jpg",
      status: "upcoming",
    },
    {
      id: 12,
      title: "Individual Villa* 95Lak",
      location: "Pollachi",
      img: "completed5.jpg",
      status: "upcoming",
    },
  ];

  const filteredProjects = projects.filter(
    (project) => project.status === activeTab,
  );

  return (
    <>
      <Navbar />
      <div>
        <div id="banner">
          <img src={require("./images/bannerproject.png")} alt="" id="img1" />
        </div>
      </div>
      <br />
      <br />
      <div id="center">
        <h1>OUR PROJECTS</h1>
      </div>
      <br />
      <br />

      <div id="Ongoing">
        <button
          //   id="ongoingchild"
          className={activeTab === "ongoing" ? "active" : ""}
          onClick={() => setactiveTab("ongoing")}
        >
          Ongoing Projects
        </button>
        <button
          //   id="ongoingchild"
          className={activeTab === "completed" ? "active" : ""}
          onClick={() => setactiveTab("completed")}
        >
          Completed Projects
        </button>
        <button
          //   id="ongoingchild"
          className={activeTab === "upcoming" ? "active" : ""}
          onClick={() => setactiveTab("upcoming")}
        >
          Upcoming Projects
        </button>
      </div>
      <br />
      <br />

      <div id="card-container">
        <div id="cardparent">
          {filteredProjects.map((project) =>{
            let {id , img , location , title} = project;

            return(
            <div id="card" key={id}>
              <div id="card1">
                <img src={require(`./images/${img}`)} alt="" id="img1" />
              </div>
              <div id="card2">
                <FaLocationDot /> {location}
              </div>
              <div id="card3">{title}</div>
            </div>
          )
          }
           )}
        </div>
      </div>
      <br />
      <br />
      <Footer />
    </>
  );
};

export default Project;
