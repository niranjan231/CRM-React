// import zIndex from "@mui/material/styles/zIndex";
// import React, { useEffect, useState } from "react";
// import { Row, Col } from "react-bootstrap";
// import { useBootstrapBreakpoints } from "react-bootstrap/esm/ThemeProvider";
// import { BsChevronDown, BsChevronUp } from "react-icons/bs";

// import "./activity.css";


// import { getActivityForLead } from "../../../../views/dashboard/app/Hook/leadHooks";
// import "./activity.css";
// import { useLocation } from "react-router-dom";

// const 
// Activity = ({ title, showActivity, setShowActivity,activities,module }) => {
   
  
//    console.log("Props received in Activity component:", { title, showActivity, activities,module });
   

//   const [screenWidth, setScreenWidth] = useState(window.innerWidth);
//   const breakPoint = 970;

//   useEffect(() => {
//     const handleResize = setScreenWidth(window.innerWidth);
//     window.addEventListener("resize", handleResize);
//     return () => {
//       window.removeEventListener("resize", handleResize);
//     }
//   })

//   return (
//     <div className="m-0 p-0" style={{position: 'relative'}}>
//       <Col sm={12} className="mb-3 bg-white rounded"
//         style={{ position: "sticky", top: 0, boxShadow: "3px 3px 10px #00000030", width: screenWidth < breakPoint && "75%", display: screenWidth < breakPoint && "none"}}
//       >
//         <Row className="p-3">
//           <Col sm={9} onClick={() => setShowActivity(!showActivity)}>
//             <h5 className="text-primary" style={{ fontSize: "1", fontWeight: "550" }}>{title}</h5>
//           </Col>
//           <Col sm={1}>
//             {showActivity === false ? (
//               <BsChevronDown className="fs-4 fw-bold" style={{ cursor: "pointer" }} onClick={() => setShowActivity(true)}/>
//             ) : (
//               <BsChevronUp className="fs-4 fw-bold" style={{ cursor: "pointer" }} onClick={() => setShowActivity(false)}/>
//             )}
//           </Col>
//         </Row>
//       </Col>

//      {activities
//       .filter((data) => data.module === module) // Filter activities by module
//      .map((data, index) =>
//   showActivity === true && (
//     <React.Fragment key={data._id}>
//       <Col
//         sm={12}
//         className={`${
//           screenWidth >= breakPoint ? "bg-white" : "bg-soft-primary"
//         } mb-2 rounded text-dark px-2`}
//         style={{
//           width: screenWidth >= breakPoint ? "100%" : "75%",
//           padding: screenWidth >= breakPoint ? "auto" : "1rem",
//           boxShadow: "3px 3px 10px #00000030",
//         }}
//       >
//         <Row className="py-2">
//           <h5 className="text-primary" style={{ fontWeight: "550" }}>
//             {data.activity} {/* Mapping activity field */}
//           </h5>
//         </Row>
//         <Row>
//           <div className="mb-2">{data.activityDesc}</div> {/* Mapping activityDesc field */}
//           <div className="text-muted" style={{ fontSize: "0.9rem" }}>
//             {new Date(data.createdAt).toLocaleString()} {/* Formatting date */}
//           </div>
//         </Row>
//       </Col>
//       <div
//         style={{
//           marginTop: "-2.5%",
//           marginLeft: screenWidth >= breakPoint ? "50%" : "40%",
//           borderLeft: "3px solid rgb(250 65 65)",
//           height: "25px",
//           display: activities.length - 1 === index && "none",
//         }}
//       ></div>
//     </React.Fragment>
//   )
// )}


//     </div>
//   );
// };



// export default Activity;

import React, { useEffect, useState } from "react";
import { Row, Col } from "react-bootstrap";
import { BsChevronDown, BsChevronUp } from "react-icons/bs";
import { getActivityForLead } from "../../../../views/dashboard/app/Hook/leadHooks";
import "./activity.css";
import { useLocation } from "react-router-dom";


const Activity = ({ title, showActivity, setShowActivity, activities, module }) => {
   
  console.log("Props received in Activity component:", { title, showActivity, activities, module });

  const [screenWidth, setScreenWidth] = useState(window.innerWidth);
  const breakPoint = 970;

  useEffect(() => {
    const handleResize = () => setScreenWidth(window.innerWidth);
    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("resize", handleResize);
    }
  }, []);

  return (
    <div className="m-0 p-0" style={{position: 'relative'}}>
      <Col sm={12} className="mb-3 bg-white rounded"
        style={{ 
          position: "sticky", 
          top: 0, 
          boxShadow: "3px 3px 10px #00000030", 
          width: screenWidth < breakPoint && "75%", 
          display: screenWidth < breakPoint && "none",


        }}
      >
        <Row className="p-3">
          <Col sm={9} onClick={() => setShowActivity(!showActivity)}>
            <h5 className="text-primary" style={{ fontSize: "1", fontWeight: "550" }}>{title}</h5>
          </Col>
          <Col sm={1}>
            {showActivity === false ? (
              <BsChevronDown className="fs-4 fw-bold" style={{ cursor: "pointer" }} onClick={() => setShowActivity(true)}/>
            ) : (
              <BsChevronUp className="fs-4 fw-bold" style={{ cursor: "pointer" }} onClick={() => setShowActivity(false)}/>
            )}
          </Col>
        </Row>
      </Col>
      
      {showActivity && (
        <div 

          style={{
            height: '400px', // Fixed height for scrollable area
            overflowY: 'auto',
            paddingRight: '5px'
          }}
        >
          {activities.map((data, index) => (
            <div key={data.id}>
              <Col sm={12} className={`${screenWidth >= breakPoint ? 'bg-white' : 'bg-soft-primary'} mb-2 rounded text-dark px-2`}
                style={{ 
                  width: screenWidth >= breakPoint ? "100%" : "75%", 
                  padding: screenWidth >= breakPoint ? "auto" : "1rem", 
                  boxShadow: "3px 3px 10px #00000030"
                }}
              >
                <Row className="py-2">
                  <h5 className="text-primary" style={{ fontWeight: "550" }}>{data.activity}</h5>
                </Row>
                <Row>
                  <div className="mb-2">{data.activityDesc}</div>
                </Row>
              </Col>
              <div
                style={{ 
                  marginTop: "-2.5%", 
                  marginLeft: screenWidth >= breakPoint ? "50%" : "40%", 
                  borderLeft: "3px solid rgb(250 65 65)", 
                  height: "25px", 
                  display: activities.length - 1 === index && "none"
                }}
              ></div>
            </div>
          ))}

      
        </div>
      )}
    </div>
  );
};

export default Activity;
//updated activity component with  each activity css fixed