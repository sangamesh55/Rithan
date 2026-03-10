import React from "react";
import { CgMailReply } from "react-icons/cg";
import { FaMailchimp } from "react-icons/fa";

const Enquiry = () => {
  return (
    <>
      <div id="enquiry">
        <div>
          <h2 style={{ color: "#444444", fontFamily: "cursive" }}>
            Enquiry Now <FaMailchimp />
          </h2>
        </div>
        <br />
        <div id="enquirypage">
          <form>
            <label>
              Name <span>*</span>
            </label>
            <input type="text" name="Name" placeholder="Name" />
            <label>
              Email ID <span>*</span>
            </label>
            <input type="email" name="Email" placeholder="Email Id" />
            <label>
              Mobile Number <span>*</span>
            </label>
            <input
              type="tel"
              name="Mobile Number"
              placeholder="Mobile Number"
              pattern="[0-9]{10}"
              maxlength="10"
            />
            <label>
              Subject <span>*</span>
            </label>
            <input type="text" name="Subject" placeholder="Subject" />
            <label>
              Message <span>*</span>
            </label>
            <textarea placeholder="Enter Your Message*"></textarea>
            <br/>
            <br/>
            <button id="button">
              SUBMIT
              <CgMailReply />
            </button>
          </form>
        </div>
      </div>
    </>
  );
};

export default Enquiry;
