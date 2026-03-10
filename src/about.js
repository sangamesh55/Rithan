import React from "react";
import Navbar from "./navbar";
import Footer from "./footer";
import Counter from "./counter";
import Enquiry from "./enquiry";

const About = () => {
  return (
    <>
      <Navbar />
      <div>
        <div id="banner">
          <img src={require("./images/bannerabout.png")} alt="" id="img1" />
        </div>
      </div>

      <br />
      <br />
      <div>
        <div id="home-container">
          <div id="home-left">
            <h1>
              Welcome To  RITHAN Promoters – Complete Home
              Construction Solutions
            </h1>

            <p>
              RITHAN Promoters is your trusted partner for end-to-end home and
              commercial construction services. We provide turnkey solutions
              that cover everything from architectural design and civil
              consulting to construction, interiors, and final handover.
            </p>

            <p>
              With a team of experienced civil engineers and construction
              professionals, we ensure quality, precision, and timely delivery.
            </p>

            <h2>We Specialize In:</h2>

            <div id="service-grid">
              <div id="service-box">
                Residential & Commercial Construction
              </div>
              <div id="service-box">Renovation & Rehabilitation</div>
              <div id="service-box">Interior Design & Execution</div>
              <div id="service-box">
                Pre- & Post-Construction Support
              </div>
              <div id="service-box">Budgeting & Cost Scheduling</div>
              <div id="service-box">Complete Construction Services</div>
            </div>
          </div>


          <div id="home-right">
            <img src={require("./images/aboutus.png")} alt="" />
          </div>
        </div>
      </div>
      <br />
      <br />
      <div id="coonoorparent">
        <p>GIRIS GARDENS</p>
        <div id="coonoor">
          <img src={require("./images/Coonoor.jpeg")} alt="" id="img2"/>
        </div>
      </div>
      <br/>
      <br/>

      <br/>
      <br/>
      <Counter/>
      <br/>
      <Footer />
    </>
  );
};

export default About;
