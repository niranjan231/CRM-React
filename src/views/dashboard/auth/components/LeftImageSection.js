import React from 'react';
import "../../../dashboard/auth/signin.css"

const LeftImageSection = ({ cubicle2 }) => {
  return (
    <div className="row ">
      <div className="col-xl-12 col-lg-8 pt-5   ">
        <div className=" justify-content-center align-items-center orbit " style={{ marginLeft: '30vw' }}>
          <div className="scrollme start-or wow zoomIn orbit-custom-shift" data-wow-delay=".2s">
            <div className="animateme" data-when="exit" data-from="0" data-to=".9" data-scale="0" data-opacity="0">
              <div className="banner-orbit-main-container d-sm-flex d-none ">
                <div className="main-orbit ">
                  <img src={cubicle2} alt="logo" style={{ width: '30rem' }} />
                  <div className="outer_text scrollme clock-spin">
                    {[...Array(8)].map((_, idx) => (
                      <span className="scrollme" key={idx}>
                        <span
                          className="circle_child animateme"
                          data-when="exit"
                          data-from="0"
                          data-to=".4"
                          data-scale=".6"
                          data-opacity="0"
                        ></span>
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LeftImageSection;
