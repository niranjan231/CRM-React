// import { Tooltip } from '@mui/material';
// import React, { useEffect, useState } from "react";
// import { useParams } from "react-router-dom";
// import { Col, Row } from "react-bootstrap";
// import {
//   BsChevronDown,
//   BsChevronUp,
//   BsFillArrowLeftCircleFill,
//   BsFillArrowRightCircleFill,
// } from "react-icons/bs";
// import { Link } from "react-router-dom";
// import Activity from "../dashboard/MainStyle/Activity";

// const ActivityBar = ({list, options, hide, path}) => {

//   const [showOptions, setShowOptions] = useState(true);
//   const [showActivity, setShowActivity] = useState(false);
//   const [showSidebar, setShowSidebar] = useState(false);

//   const id = useParams();

//   const [screenWidth, setScreenWidth] = useState(window.innerWidth);
//   const breakPoint = 1200;

//   useEffect(() => {
//     const handleResize = () => setScreenWidth(window.innerWidth);
//     window.addEventListener("resize", handleResize);
//     return () => {
//       window.removeEventListener("resize", handleResize);
//     }
//   })


//   return (
//     <div className="m-0 p-0" style={{ width: screenWidth > breakPoint ? "25%" : "5%" }}>
//       {screenWidth >= breakPoint ? (
//         <Row className="ms-2" style={{   width: "95%",   maxWidth: "95%",   height: "10vh",   maxHeight: "100%", }}>
//           <div className="bg-white py-2 px-0 rounded m-0 mb-2" style={{display: list ? 'none' : 'block', boxShadow: "2px 2px 5px #00000030" }}>
//             <div className="w-100 row m-0 p-0" onClick={() => setShowOptions(!showOptions)}>
//               <Col sm={10} className="fs-5 text-primary fw-semibold text-start">Options</Col>
//               <Col sm={1} className="text-end">
//                 {showOptions === false ? (
//                   <BsChevronDown className="fs-4" onClick={() => setShowOptions(true)} style={{ cursor: "pointer" }}/>
//                 ) : (
//                   <BsChevronUp className="fs-4" onClick={() => setShowOptions(false)} style={{ cursor: "pointer" }}/>
//                 )}
//               </Col>
//             </div>
//             {showOptions === true && <div>{options()}</div>}
//           </div>
//           <div
//             className="m-0 p-0"
//             style={{ maxHeight: "100vh", overflowX: "hidden", overflowY: "scroll", scrollBehavior: "smooth", display: hide && 'none'}}>
//             <Activity title="Recent Activities" showActivity={showActivity} setShowActivity={setShowActivity}/>
//           </div>
//         </Row>
//       ) : (
//         <Row sm={1} className="mx-2 w-100" style={{ minHeight: "100vh", width: "2rem" }}>
//           <div className="activity-bar">
//             <Tooltip title={hide ? 'Options' : 'Activities'} key="activities">
//               <Link to="#">
//                 <BsFillArrowLeftCircleFill className={path ? 'text-primary fs-2' : 'text-white fs-2'}
//                 onClick={() => setShowSidebar(!showSidebar)} style={{ cursor: "pointer" }}/>
//               </Link>
//             </Tooltip>
//           </div>
//           <nav className={showSidebar ? "activity-menu active" : "activity-menu"} style={{ minHeight: "100vh" }}>
//             <div className="activity-menu-items">
//               <div className="activitybar-toggle h-1">
//                 <Tooltip title={ hide ? 'Close Options' : 'Close Activities'} key="clsActivity">
//                   <Link to="#">
//                     <BsFillArrowRightCircleFill className="text-primary fs-2" onClick={() => setShowSidebar(!showSidebar)} style={{ cursor: "pointer" }}/>
//                   </Link>
//                 </Tooltip>
//               </div>
//               <div style={{ width: "50%" }}>
//                 <div className="w-75 bg-white py-2 rounded m-0 mb-2 me-5"
//                   style={{display: list && "none", boxShadow: "3px 3px 10px #00000030", borderTop: "1px solid #c8c9ca", borderLeft: "1px solid #c8c9ca"}}
//                 >
//                   <Row className="mx-2" onClick={() => setShowOptions(!showOptions)}>
//                     <Col sm={9}><h4 className="text-primary">Options</h4></Col>
//                     <Col sm={1}>
//                       {showOptions === false ? (
//                         <BsChevronDown className="fs-4" onClick={() => setShowOptions(true)} style={{ cursor: "pointer" }}/>
//                       ) : (
//                         <BsChevronUp className="fs-4" onClick={() => setShowOptions(false)} style={{ cursor: "pointer" }}/>
//                       )}
//                     </Col>
//                   </Row>
//                   {showOptions === true && <div>{options()}</div>}
//                 </div>
//                 <Col sm={12} className="mb-3 bg-white rounded"
//                   style={{ position: "sticky", boxShadow: "3px 3px 10px #00000030", width: screenWidth < breakPoint && "75%", display: hide && 'none'}}
//                 >
//                   <Row className="p-3">
//                     <Col sm={9} onClick={() => setShowActivity(!showActivity)}>
//                       <h5 className="text-primary" style={{ fontSize: "1", fontWeight: "550" }}>Recent Activities</h5>
//                     </Col>
//                     <Col sm={1}>
//                       {showActivity === false ? (
//                         <BsChevronDown className="fs-4 fw-bold" style={{ cursor: "pointer" }} onClick={() => setShowActivity(true)}/>
//                       ) : (
//                         <BsChevronUp className="fs-4 fw-bold" style={{ cursor: "pointer" }} onClick={() => setShowActivity(false)}/>
//                       )}
//                     </Col>
//                   </Row>
//                 </Col>
//                 {/* <div style={{ maxHeight: "100vh", overflowX: "hidden", overflowY: "scroll", scrollBehavior: "smooth", display: hide && 'none'}}>
//                   <Activity title="Recent Activities" showActivity={showActivity} setShowActivity={setShowActivity}/>
//                 </div> */}
//               </div>
//             </div>
//           </nav>
//         </Row>
//       )}
//     </div>
//   );
// };

// export default ActivityBar;
import { Tooltip } from "@mui/material";
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Col, Row } from "react-bootstrap";
import { BsChevronDown, BsChevronUp, BsFillArrowLeftCircleFill, BsFillArrowRightCircleFill } from "react-icons/bs";
import { Link } from "react-router-dom";
import Activity from "../dashboard/MainStyle/Activity";
import { getActivityForLead } from "../../../views/dashboard/app/Hook/leadHooks";
import { useLocation } from "react-router-dom";
import { getEntityRecentActivities } from "../../../views/dashboard/app/Hook/recentActivityHooks";

const ActivityBar = ({ list, options, hide, path }) => {
  // console.log("props in ActivityBar:", { list, options, hide, path });
// console.log("Options Prop:", options);
// console.log("List Prop:", list);

   const location = useLocation();
   console.log("props recieved in activity bar", options)
  const module = location.pathname.split("/")[3]; // Extracting module from the URL
  
  console.log("Current Module Inferred from URL:", module);
  const [showOptions, setShowOptions] = useState(true);
  const [showActivity, setShowActivity] = useState(false);
  const [showSidebar, setShowSidebar] = useState(false);
  const [activities, setActivities] = useState([]);
  const [screenWidth, setScreenWidth] = useState(window.innerWidth);
  const breakPoint = 1200;

  const id = useParams();

  useEffect(() => {
    const handleResize = () => setScreenWidth(window.innerWidth);
    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

 useEffect(() => {
  console.log("ActivityBar Mounted");
  

  // Add fetch logic if data is being fetched here
  // console.log("Fetching activity data...");
  const fetchActivities = async () => {
    try {
      //  const response = await getActivityForLead(); // Replace with actual API call
     
      const response = await getEntityRecentActivities(module); // Replace with actual API call
      console.log("Fetched Activities Response:", response);


      if (response.status===200 && response.data) {
        setShowActivity(true); // Example of setting activity state
        // console.log("Activities Data:", response.data);
         if (response?.data) {
        setActivities(response.data.data); // Set activities in state
      }
      } else {
        // console.error("Error fetching activities:", response.message);
      }
    } catch (error) {
      // console.error("Error fetching activities:", error);
    }
  };

  fetchActivities();
}, []);
//recent activity fetched

  // return (
  //   <div className="m-0 p-0" style={{ width: screenWidth > breakPoint ? "25%" : "5%" }}>
  //     {screenWidth >= breakPoint ? (
  //       <Row className="ms-2" style={{ width: "95%", maxWidth: "95%", height: "10vh", maxHeight: "100%" }}>
  //         <div
  //           className="bg-white py-2 px-0 rounded m-0 mb-2"
  //           style={{
  //             display: list ? "none" : "block",
  //             boxShadow: "2px 2px 5px #00000030",
  //           }}
  //         >
  //           <div className="w-100 row m-0 p-0" onClick={() => setShowOptions(!showOptions)}>
  //             <Col sm={10} className="fs-5 text-primary fw-semibold text-start">
  //               Options
  //             </Col>
  //             <Col sm={1} className="text-end">
  //               {showOptions === false ? (
  //                 <BsChevronDown className="fs-4" onClick={() => setShowOptions(true)} style={{ cursor: "pointer" }} />
  //               ) : (
  //                 <BsChevronUp className="fs-4" onClick={() => setShowOptions(false)} style={{ cursor: "pointer" }} />
  //               )}
  //             </Col>
  //           </div>
  //           {showOptions === true && <div>{options()}</div>}
  //         </div>
  //         <div
  //           className="m-0 p-0"
  //           style={{
  //             maxHeight: "100vh",
  //             overflowX: "hidden",
  //             overflowY: "scroll",
  //             scrollBehavior: "smooth",
  //             display: hide && "none",
  //           }}
  //         >
  //           <Activity
  //             title="Recent Activities"
  //             showActivity={showActivity}
  //             setShowActivity={setShowActivity}
  //             activities={activities} // Pass fetched activities
  //             module={module}
            
  //           />
  //         </div>
  //       </Row>
  //     ) : (
  //       // Mobile view (similar updates can be made here)
  //       <></>
  //     )}
  //   </div>
  // );
  return (
  <div className="m-0 p-0" style={{ width: screenWidth > breakPoint ? "25%" : "5%", height: "100vh",  }}>
    {screenWidth >= breakPoint ? (
      <Row className="ms-2" style={{ width: "95%", maxWidth: "95%", height: "10vh", maxHeight: "100%" }}>
        <div
          className="bg-white py-2 px-0 rounded m-0 mb-2"
          style={{
            display: list ? "none" : "block", // Debug `list`
            boxShadow: "2px 2px 5px #00000030",
          }}
        >
          {console.log("List state:", list)} {/* Debug list state */}
          <div className="w-100 row m-0 p-0" onClick={() => setShowOptions(!showOptions)}>
            <Col sm={10} className="fs-5 text-primary fw-semibold text-start">
              Options
            </Col>
            <Col sm={1} className="text-end">
              {console.log("ShowOptions state:", showOptions)} {/* Debug showOptions state */}
              {showOptions === false ? (
                <BsChevronDown
                  className="fs-4"
                  onClick={() => {
                    console.log("BsChevronDown clicked"); // Log click event
                    setShowOptions(true);
                  }}
                  style={{ cursor: "pointer" }}
                />
              ) : (
                <BsChevronUp
                  className="fs-4"
                  onClick={() => {
                    console.log("BsChevronUp clicked"); // Log click event
                    setShowOptions(false);
                  }}
                  style={{ cursor: "pointer" }}
                />
              )}
            </Col>
          </div>
          {showOptions === true && (
            <div>
              {console.log("Options component rendered")} {/* Debug options rendering */}
              {options()} {/* Debug if options() is being executed */}
            </div>
          )}
        </div>
        <div
          className="m-0 p-0"
          style={{
            maxHeight: "100vh",
            overflowX: "hidden",
            overflowY: "scroll",
            scrollBehavior: "smooth",
            display: hide && "none", // Debug `hide`
          }}
        >
          {console.log("Hide state:", hide)} {/* Debug hide state */}
          <Activity
            title="Recent Activities"
            showActivity={showActivity}
            setShowActivity={setShowActivity}
            activities={activities} // Pass fetched activities
            module={module}
          />
        </div>
      </Row>
    ) : (
      // Mobile view (similar updates can be made here)
      <></>
    )}
  </div>
);


};

export default ActivityBar;
