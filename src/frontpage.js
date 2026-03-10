import React from "react";
import Navbar from "./navbar";
import DarkVariantExample from "./slider";
import { AiFillHighlight } from "react-icons/ai";
import { GiHouse } from "react-icons/gi";
import { SiNounproject } from "react-icons/si";
import Footer from "./footer";
import { useNavigate } from "react-router-dom";

const Frontpage = () => {

const navigation = useNavigate();

  return (
    <>
      <Navbar />

      <div>
        <DarkVariantExample />
      </div>
      <br />
      <br />
      <div id="whole">
        <div id="wel">
          <div>
            <h2 id="welcome">Welcome To RITHAN BUILDER & PROMOTERS </h2>
          </div>
          <div>
            <GiHouse id="light" />
          </div>
        </div>
        <br />
        <br />

        <div id="about">
          <div id="aboutparent">
            <div id="about1">ABOUT US</div>
            <div id="about2">
              <p>
                RITHAN BUILDERS & PROMOTERS is a premiere builders and a well
                renowned Property developers in Coimbatore. . For the last 15
                years, the company has grown with good vision into reality.
                Today the company’s name has its own quality Construction
                business in the city. We are committed to design, develop,
                construct Residential, Commercial complexes and all types of
                Buildings, We are able to work closely with the customer from
                the planning stage through occupancy, assuring the customers’
                needs are Fulfilled with pleasance. A number of construction
                projects followed and the Group acquired an enviable reputation
                for the quality of work, timely completion, affordable prices
                and total customer satisfaction. We sincerely work to hold to
                the basic principles that have been instilled since the
                inception. Honesty, commitment, quality, service and value are
                key components that the company works to attain on every
                project.
              </p>
            </div>
            <div id="about3"><a href="" onClick={()=>{navigation(`/aboutpage`)}}>READ MORE</a></div>
          </div>
          <div id="aboutimg">
            <img src={require("./images/aboutimg.jpg")} alt="" id="img1" />
          </div>
        </div>

        <br />
        <br />

        <div>
          <section id="services">
            <h2>Our Services</h2>

            <div id="service-container">
              <div id="service-box">
                <span>Real Estate Services</span>
                <div id="icon">🔧</div>
              </div>

              <div id="service-box">
                <span>Property Development Services</span>
                <div id="icon">🔧</div>
              </div>

              <div id="service-box">
                <span>Property Consultancy Services</span>
                <div id="icon">🔧</div>
              </div>

              <div id="service-box">
                <span>Land Development Services</span>
                <div id="icon">🔧</div>
              </div>

              <div id="service-box">
                <span>Land Promoting Services</span>
                <div id="icon">🔧</div>
              </div>

              <div id="service-box">
                <span>Best Service Providers</span>
                <div id="icon">🔧</div>
              </div>
            </div>
          </section>
        </div>

        <br />
        <br />

        <div>
          <div id="wel">
            <div>
              <SiNounproject id="light" />
            </div>
            <div>
              <h2 id="welcome">Our Projects</h2>
            </div>
            <div>
              <SiNounproject id="light" />
            </div>
          </div>
        </div>

        <br />
        <br />
        <div id="projectparent">
          <div id="project">
            <div id="project1">
              <img src={require("./images/project1.jpg")} alt="" id="img1" />
            </div>
            <div id="project2">Natchathra Avenue</div>
            <div id="project3" onClick={()=>{navigation(`/projectpage`)}}>READ MORE</div>
          </div>

          <div id="project">
            <div id="project1">
              <img src={require("./images/project2.jpg")} alt="" id="img1" />
            </div>
            <div id="project2">Completed Projects</div>
            <div id="project3" onClick={()=>{navigation(`/projectpage`)}}>READ MORE</div>
          </div>

          <div id="project">
            <div id="project1">
              <img src={require("./images/project3.jpg")} alt="" id="img1" />
            </div>
            <div id="project2">Upcoming Projects</div>
            <div id="project3" onClick={()=>{navigation(`/projectpage`)}}>READ MORE</div>
          </div>
        </div>

        <br />
        <br />

        <div>
          <section id="info-section">
            <div id="info-container">
              <div id="info-box">
                <div id="icon-box">🔗</div>
                <h3>Our Projects</h3>
                <p>
                  We are a trusted and experienced builder & promoter company
                  committed to delivering high-quality residential and
                  commercial projects. Our focus is on creating modern,
                  well-planned, and value-driven properties that meet the needs
                  of today’s families and businesses.
                </p>
              </div>

              <div id="info-box">
                <div id="icon-box">⚙️</div>
                <h3>Location Advantages</h3>
                <p>📍 11, Nadu Street , Gobichettipalayam , Erode District - 638452.</p>
                <p>📍 Ottupattarai , Coonoor , Nilgiris , Tamil Nadu - 643105.</p>
              </div>

              <div id="info-box">
                <div id="icon-box">📱</div>
                <h3>Contact Us</h3>
                <p>
                  Ph : +91 73737 23163, 94886 76768 <br />
                  Email : rithanpromoters@gmail.com
                </p>
              </div>
            </div>
          </section>
        </div>

          <br />
        <br />

      </div>

      <Footer/>
    </>
  );
};

export default Frontpage;
