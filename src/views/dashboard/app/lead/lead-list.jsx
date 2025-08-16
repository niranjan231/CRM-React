// import React, { useState, useEffect } from "react";
// import { useParams } from "react-router-dom";
// import { Row, Col, Container } from "react-bootstrap";
// import { Link } from "react-router-dom";
// import topHeader from "../../../../assets/images/dashboard/top-header.png";
// import Activity from "../../../../components/partials/dashboard/MainStyle/Activity";
// import {
//   BsFillArrowLeftCircleFill,
//   BsFillArrowRightCircleFill,
// } from "react-icons/bs";
// // import Pagination from "../pagination/pagination";
// import Pagination from "../pagination/pagination";
// import { API } from "../../../../backend";
// import { AiOutlineEye } from "react-icons/ai";
// import { BsSearch } from "react-icons/bs";
// import { FiEdit, FiEye } from "react-icons/fi";
// import { HiOutlinePencilAlt } from "react-icons/hi";
// import { MdDeleteOutline, MdOutlineCancel } from "react-icons/md";
// import { Modal, Button } from "react-bootstrap";
// import Cancel from "@mui/icons-material/Cancel";
// import Delete from "@mui/icons-material/Delete";
// // import { Tooltip } from '@mui/material';
// import { Tooltip } from '@mui/material';
// import {
//   darkScrollbar,
//   selectClasses,
//   unstable_composeClasses,
// } from "@mui/material";
// import "./lead.css";
// import LeadSearch from "./lead-search";
// import LeadTable from "./lead-main/lead-table";
// import { display } from "@mui/system";

// const LeadList = () => {
//   const searchObj = Object.freeze({
//     clientName: "",
//     clientEmail: "",
//     clientPhone: "",
//     clientCity: "",
//     clientCountry: "",
//   });
//   const { id } = useParams();

//   const init = Object.freeze({});
//   const [filterLead, setFilterLead] = useState([init]);
//   const [newLeadList, setNewLeadList] = useState([]);
//   // console.log(filterLead, "filterLead");
//   const [data, setData] = useState([]);
//   const [filterStatus, setFilterStatus] = useState("all");
//   const [show, setShow] = useState(false);
//   const [deletedLeads, setDeletedLeads] = useState({});
//   const [showActivity, setShowActivity] = useState(false);
//   const [searchBtn, setSearchBtn] = useState(searchObj);
//   const [searchByName, setSearchByName] = useState(false);
//   const [searchById, setSearchById] = useState(false);
//   const [searchByEmail, setSearchByEmail] = useState(false);
//   const [searchByCountry, setSearchByCountry] = useState(false);
//   const [searchByCity, setSearchByCity] = useState(false);
//   const [actions, setActions] = useState(false);
//   const [screenWidth, setScreenWidth] = useState(window.innerWidth);
//   const breakPoint = 970;

//   const [arr, setArr] = useState([]);
//   const [checked, setChecked] = useState([]);
//   const [dataChecked, setDataChecked] = useState([]);

//   const orgId = localStorage.getItem("orgID");

//   const getLeadByStatus = async (status) => {
//     if (status === "Deleted") {
//       await fetch(`${API}/lead/deleted-list${orgId}`, {
//         method: "get",
//         headers: {
//           "content-type": "application/json",
//           "access-control-allow-origin": "*",
//         },
//       })
//         .then((res) => res.json())
//         .then((response) => {
//           if (response.status === 200) {
//             // setNewLeadList(setFilterLead(response.data));
//             setNewLeadList(response.data);
//             setFilterLead(response.data);
//             getLeadByID(response.data[0]._id);
//           } else {
//             console.log("something went wrong");
//           }
//         })
//         .catch((err) => console.log(err.message));
//     } else {
//       status === "All"
//         ? await fetch(`${API}/lead/list/${orgId}`, {
//             method: "get",
//             headers: {
//               "content-type": "application/json",
//               "access-control-allow-origin": "*",
//             },
//           })
//             .then((res) => res.json())
//             .then((response) => {
//               console.log("GetAll lead", response.data);
//               if (response.status === 200) {
//                 console.log("If block ", response.data);
//                 setNewLeadList(response.data);
//                 setFilterLead(response.data);
//                 getLeadByID(response.data[0]._id);
//               } else {
//                 console.log("something went wrong");
//               }
//             })
//             .catch((err) => console.log(err.message))
//         : await fetch(`${API}/lead/leadByStatus/${orgId}/${status}`, {
//             method: "get",
//             headers: {
//               "content-type": "application/json",
//               "access-control-allow-origin": "*",
//             },
//           })
//             .then((res) => res.json())
//             .then((response) => {
//               if (response.status === 200) {
//                 setNewLeadList(response.data);
//                 // setNewLeadList(setFilterLead(response.data));
//                 setFilterLead(response.data);
//                 getLeadByID(response.data[0]._id);
//               } else {
//                 console.log("something went wrong");
//               }
//             })
//             .catch((err) => console.log(err.message));
//     }
//   };

//   // const deleteAllLeads = async (data) => {
//   //   await fetch(`${API}/lead/delete-lead/${data}`, {
//   //     method: "PATCH",
//   //     mode: "cors",
//   //     headers:{
//   //       "Content-Type": "application/json",
//   //       "Access-Control-Allow-Origin": "*"
//   //     }
//   //   })
//   //   .then((res) => res.json())
//   //   .then((response) => {
//   //     console.log("Leads deleted")
//   //     if(response.status === 200){
//   //       console.log("leads deleted (If block)")
//   //     }
//   //     else{
//   //       console.log("Something went wrong");
//   //     }
//   //   })
//   //   .catch((err) => err.message);
//   // }

//   const getLeadByID = async (data) => {
//     await fetch(`${API}/lead/leadById/${data}`)
//       .then((res) => res.json())
//       .then((response) => {
//         if (response.status === 200) {
//           setArr(response.data);
//         } else {
//           console.log("Something went wrong");
//         }
//       })
//       .catch((err) => console.log(err.message));
//   };

//   useEffect(() => {
//     getLeadByStatus();
//   }, []);

//   const getDeletedLeads = async () => {
//     await fetch(`${API}/lead/deleted-list`, {
//       method: "get",
//       headers: {
//         "Content-Type": "application/json",
//         "Access-Control-Allow-Origin": "*",
//       },
//     })
//       .then((res) => res.json())
//       .then((response) => {
//         if (response.status === 200) {
//           setDeletedLeads(response.data);
//         } else {
//           console.log("Something went wrong");
//         }
//       });
//   };

//   useEffect(() => {
//     getDeletedLeads();
//   }, []);

//   // const handleSelectLead = (e) => {
//   //   var updatedList = [...checked];
//   //   if (e.target.checked) {
//   //     updatedList = [...checked, e.target.value];
//   //   } else {
//   //     updatedList.splice(checked.indexOf(e.target.value), 1);
//   //   }
//   //   setChecked(updatedList);
//   //   console.log("updated list", updatedList);
//   // };

//   const handleSelectLead = (event) => {
//     var updatedList = [...checked];
//     if (checked) {
//       updatedList = [...checked, event.target.value];
//     } else {
//       updatedList.splice(checked.indexOf(event.target.value), 1);
//     }
//     setChecked(updatedList);
//     console.log("new list ", updatedList);
//   };

//   // const handleSelectAll = (e) => {
//   //   const { value, checked } = e.target;
//   //   if (value === "selectAll") {
//   //     let temp = filterLead.map((lead) => {
//   //       return { ...lead, isChecked: checked };
//   //     });
//   //     setFilterLead(temp);
//   //     filterLead.map((lead) => {
//   //       if (lead.isChecked) {
//   //         arr.push(lead._id);
//   //       } else {
//   //         arr.pop(lead._id);
//   //       }
//   //       setFilterLead(temp);
//   //       console.log("New array", arr);
//   //     });
//   //   } else {
//   //     setArr([]);
//   //     let temp1 = filterLead.map((lead) =>
//   //       lead._id === value ? { ...lead, isChecked: checked } : lead
//   //     );
//   //     var updatedList = [...dataChecked];
//   //     if (e.target.checked) {
//   //       updatedList = [...dataChecked.e.target.value];
//   //     } else {
//   //       updatedList.splice(dataChecked.indexOf(e.target.value), 1);
//   //     }
//   //     setChecked(updatedList);

//   //     setChecked(temp1);
//   //   }
//   // };

//   const handleSelectAll = (e) => {
//     const { value, checked } = e.target;
//     // console.log(e.target.value);
//     if (value === "selectAll") {
//       let temp = filterLead.map((user) => {
//         return { ...user, isChecked: checked };
//       });
//       setFilterLead(temp);
//       temp.map((user) => {
//         if (user.isChecked) {
//           arr.push(user._id);
//         } else {
//           arr.pop(user._id);
//         }
//         setFilterLead(temp);
//         // console.log(arr, item, temp);
//       });
//     } else {
//       setArr([]);
//       let temp1 = filterLead.map((user) =>
//         user._id === value ? { ...user, isChecked: checked } : user
//       );
//       var updatedList = [...dataChecked];
//       if (e.target.checked) {
//         updatedList = [...dataChecked, e.target.value];
//       } else {
//         updatedList.splice(dataChecked.indexOf(e.target.value), 1);
//       }
//       setChecked(updatedList);
//       // console.log(dataChecked);
//       setChecked(temp1);
//       // console.log(item);
//     }
//   };

//   console.log("data checked", dataChecked);

//   const deleteLead = async (data) => {
//     console.log("deleted lead by id", data);
//     await fetch(`${API}/lead/delete-lead/${data}`, {
//       method: "PATCH",
//       mode: "no-cors",
//       headers: {
//         "content-type": "application/json",
//         "access-allow-conrol-origin": "*",
//       },
//     })
//       .then((res) => res.json())
//       .then((response) => {
//         if (response.status === 200) {
//           filterLead();
//         } else {
//           console.log("Something went wrong");
//         }
//         filterLead();
//       })
//       .catch((err) => console.log(err.message));
//   };

//   const deleteAllLeads = () => {
//     dataChecked.map((e) => deleteLead(e));
//   };

//   const submitSearch = async (e) => {
//     // Search();
//     e.preventDefault();
//     await fetch(`${API}/lead/leadSearch`, {
//       method: "POST",
//       headers: {
//         "Content-Type": "application/json",
//         "Access-Control-Allow-Origin": "*",
//       },
//       body: JSON.stringify(searchBtn),
//     })
//       .then((res) => res.json())
//       .then((response) => {
//         console.log("Search data");
//         if (response.status === 200) {
//           // (searchBtn === "" ? setFilterLead(response.data) : setFilterLead(response.data))
//           setNewLeadList(response.data);
//           setFilterLead(response.data);
//         } else {
//           console.log("Something went wrong");
//         }
//       })
//       .catch((err) => console.log(err.message));
//   };

//   useEffect(() => {
//     getLeadByID(id);
//   }, []);

//   useEffect(() => {
//     const status = "All";
//     getLeadByStatus(status);
//   }, []);

//   useEffect(() => {
//     submitSearch();
//   }, []);

//   const handleView = (e) => {
//     getLeadByID(e);
//   };

//   // const handleSelectLead = (e) => {
//   //   const { value, checked } = e.target;
//   //   if (checked) {
//   //     setChecked([...isChecked], value)
//   //     setChecked([...checked, value]);
//   //   } else {
//   //     setChecked(checked.filter((e) => e !== value));
//   //   }
//   //   console.log("handleCheck", checked);
//   // };

//   const handleSelect = (e) => {
//     setFilterStatus(e.target.value);
//     console.log(e.target.value);
//     getLeadByStatus(e.target.value);
//   };

//   const [getId, setGetId] = useState("");
//   const handleShow = (id) => {
//     setGetId(id);
//     setShow(true);
//   };

//   console.log("filterLead", filterLead);
//   console.log("newLeadList", newLeadList);

//   const handleClose = () => {
//     setShow(false);
//   };

//   const handleGet = (e) => {
//     e.preventDefault();
//     setSearchBtn({
//       ...searchBtn,
//       [e.target.name]: e.target.value,
//     });
//   };

//   useEffect(() => {
//     const handleResize = () => setScreenWidth(window.innerWidth);
//     window.addEventListener("resize", handleResize);
//     return () => {
//       window.removeEventListener("resize", handleResize);
//     };
//   }, []);

//   const [showPerPage, setShowPerPage] = useState(10);
//   const [pagination, setPagination] = useState({
//     start: 0,
//     end: showPerPage,
//   });

//   const onPaginationChange = (start, end) => {
//     setPagination({ start: start, end: end });
//   };

//   console.log(searchBtn);
//   return (
//     <div
//       onClick={() => {
//         actions === true && setActions(false);
//       }}
//     >
//       <div
//         className="iq-navbar-header"
//         style={{
//           height: "180px",
//           backgroundSize: "cover",
//           backgroundImage: `url(${topHeader})`,
//         }}
//       >
//         <Container fluid className=" iq-container">
//           <Row style={{marginTop: "-2%"}}>
//             <div className="d-flex justify-content-between flex-wrap">
//               <div>
//                 <h1>Leads</h1>
//                 <Row>
//                   <Col>
//                     <select
//                       onChange={handleSelect}
//                       className="py-2 px-2 rounded border border-primary"
//                     >
//                       <option>All</option>
//                       <option>Hold</option>
//                       <option>Lost</option>
//                       <option>Deleted</option>
//                     </select>
//                   </Col>
//                   {/* <Col>
//                     <div className="bg-white rounded-pill w-100 py-2 px-3">
//                       <MdDeleteOutline
//                         className="text-danger"
//                         // onClick={deleteAllLeads}
//                         onClick={() => handleShow()}
//                         style={{ fontSize: "1rem", cursor: "pointer" }}
//                       />
//                     </div>
//                   </Col> */}
//                 </Row>
//               </div>
//               <div className="d-flex align-items-center">
//                 <Link
//                   to="/dashboard/app/lead/add-lead"
//                   className="btn btn-add"
//                 >
//                   Add Lead
//                 </Link>
//               </div>
//             </div>
//           </Row>
//         </Container>
//       </div>
//       <div
//         className="d-flex text-dark"
//         style={{ marginTop: "%", flexDirection: "row" }}
//       >
//         <Row
//           sm={3}
//           className="w-25 rounded mx-2"
//           style={{ height: "100%", marginRight: "10%" }}
//         >
//           <Col sm={12} className="rounded bg-white">
//             <Row className="py-2">
//               <h5 className="text-primary" style={{ fontWeight: "550" }}>
//                 About Lead
//               </h5>
//             </Row>
//             <Row className="py-1">
//               <Col md={6} sm={12}>
//                 <div style={{ fontWeight: "550" }}>Title: </div>
//               </Col>
//               <Col>{arr.title}</Col>
//             </Row>
//             <Row className="py-1">
//               <Col md={6} sm={12}>
//                 <div style={{ fontWeight: "550" }}> Closure Date: </div>
//               </Col>
//               <Col>{arr.closureDate}</Col>
//             </Row>
//             <Row className="py-1">
//               <Col md={6} sm={12}>
//                 <div style={{ fontWeight: "550" }}>Created At: </div>
//               </Col>
//               <Col>{arr.createdDate}</Col>
//             </Row>
//             <Row className="py-1">
//               <Col md={6} sm={12}>
//                 <div style={{ fontWeight: "550" }}>Stage: </div>
//               </Col>
//               <Col>{arr.stage}</Col>
//             </Row>
//             <Row className="py-1">
//               <Col md={6} sm={12}>
//                 <div style={{ fontWeight: "550" }}>Estimated Worth: </div>
//               </Col>
//               <Col>{arr.estimatedWorth}</Col>
//             </Row>
//           </Col>

//           <Col sm={12} className="mt-2 rounded bg-white">
//             <Row className="py-2">
//               <h5 className="text-primary" style={{ fontWeight: "550" }}>
//                 About Client
//               </h5>
//             </Row>
//             <Row className="py-1">
//               <Col md={3} sm={12}>
//                 <div style={{ fontWeight: "550" }}>Name: </div>
//               </Col>
//               <Col>{arr.clientName}</Col>
//             </Row>
//             <Row className="py-1">
//               <Col md={3} sm={12}>
//                 <div style={{ fontWeight: "550" }}>Email: </div>
//               </Col>
//               <Col>{arr.clientEmail}</Col>
//             </Row>
//             <Row className="py-1">
//               <Col md={3} sm={12}>
//                 <div style={{ fontWeight: "550" }}>Phone: </div>
//               </Col>
//               <Col>{arr.clientPhone}</Col>
//             </Row>
//           </Col>

//           <Col sm={12} className="mt-2 rounded bg-white">
//             <Row className="py-2">
//               <h5 className="text-primary" style={{ fontWeight: "550" }}>
//                 About Organization
//               </h5>
//             </Row>
//             <Row className="py-1">
//               <Col md={3} sm={12}>
//                 <div style={{ fontWeight: "550" }}>Name: </div>
//               </Col>
//               <Col>{arr.orgName}</Col>
//             </Row>
//             <Row className="py-1">
//               <Col md={3} sm={12}>
//                 <div style={{ fontWeight: "550" }}>State: </div>
//               </Col>
//               <Col>{arr.State}</Col>
//             </Row>
//             <Row className="py-1">
//               <Col md={3} sm={12}>
//                 <div style={{ fontWeight: "550" }}>District: </div>
//               </Col>
//               <Col>{arr.District}</Col>
//             </Row>
//           </Col>
//         </Row>

//         <Row
//           sm={7}
//           className={`h-100 bg-white rounded mx-2 mb-5`}
//           style={{
//             minWidth: screenWidth >= breakPoint ? "50%" : "50%",
//             width: "70%",
//             maxWidth: "80%",
//           }}
//         >
//           <div className="table-responsive mt-2" style={{ minHeight: "50vh" }}>
//             <table className="table-responsive" style={{ width: "100%" }}>
//               <thead>
//                 <tr
//                   className="h-20 text-primary fw-bold"
//                   style={{ borderBottom: "1px solid #a09fa3" }}
//                 >
//                   <th className="fw-bold" style={{ fontSize: "0.8rem" }}>
//                     <input
//                       type="checkbox"
//                       id="id"
//                       className="ms-0 "
//                       name="selectAll"
//                       value="selectAll"
//                       checked={
//                         filterLead.filter((lead) => lead?.isChecked !== true)
//                           .length < 1
//                       }
//                       style={{ margin: "0.5rem", cursor: "pointer"}}
//                       onChange={handleSelectAll}
//                     />
//                   </th>
//                   <th
//                     className="fw-bold"
//                     style={{
//                       fontSize: "0.8rem",
//                       width: "10%",
//                       paddingLeft: "1rem",
//                     }}
//                   >
//                     {searchById === false ? (
//                       <>
//                         Id
//                         <BsSearch
//                           id="ldeadSeaerchIcon"
//                           style={{ fontSize: "0.6rem", cursor: "pointer" }}
//                           onClick={() => setSearchById(!searchById)}
//                         />
//                       </>
//                     ) : (
//                       <>
//                         <input
//                           type="text"
//                           name="id"
//                           id="leadSearchById"
//                           // className="testingClass"
//                           placeholder="ID"
//                           className="fomr-control"
//                           onChange={(e) => handleGet(e)}
//                         />
//                         <MdOutlineCancel
//                           // id="ldeadSeaerchIcon"
//                           style={{
//                             fontSize: "1rem",
//                             cursor: "pointer",
//                             // marginLeft: "5px",
//                           }}
//                           onClick={() => setSearchById(!searchById)}
//                         />
//                       </>
//                     )}
//                   </th>
//                   <th
//                     className="fw-bold"
//                     style={{ fontSize: "0.8rem", width: "20%" }}
//                   >
//                     {searchByName === false ? (
//                       <>
//                         <div
//                           style={{
//                             width: "70%",
//                             display: "inline",
//                             marginRight: "10%",
//                           }}
//                         >
//                           Name
//                         </div>
//                         <BsSearch
//                           id="ldeadSeaerchIcon"
//                           style={{ fontSize: "0.6rem", cursor: "pointer" }}
//                           onClick={() => setSearchByName(!searchByName)}
//                         />
//                       </>
//                     ) : (
//                       <>
//                         <form onSubmit={submitSearch}>
//                           <input
//                             type="search"
//                             name="clientName"
//                             // id="leadSearchById"
//                             placeholder="Name"
//                             // className="fomr-control"
//                             className="testInput"
//                             onChange={(e) => handleGet(e)}
//                           />
//                           <MdOutlineCancel
//                             // id="ldeadSeaerchIcon"
//                             style={{
//                               fontSize: "1rem",
//                               cursor: "pointer",
//                               // marginLeft: "5px",
//                             }}
//                             onClick={() => setSearchByName(!searchByName)}
//                           />
//                         </form>
//                       </>
//                     )}
//                   </th>
//                   <th
//                     className="fw-bold"
//                     style={{ fontSize: "0.8rem", textAlign: "center" }}
//                   >
//                     {searchByEmail === false ? (
//                       <>
//                         Email
//                         <BsSearch
//                           id="ldeadSeaerchIcon"
//                           style={{ fontSize: "0.6rem", cursor: "pointer" }}
//                           onClick={() => setSearchByEmail(!searchByEmail)}
//                         />
//                       </>
//                     ) : (
//                       <>
//                         <form onSubmit={submitSearch}>
//                           <input
//                             type="search"
//                             // id="leadSearchById"
//                             className="testInput"
//                             name="clientEmail"
//                             placeholder="Email"
//                             onChange={(e) => handleGet(e)}
//                           />
//                           <MdOutlineCancel
//                             style={{
//                               fontSize: "1rem",
//                               cursor: "pointer",
//                             }}
//                             onClick={() => setSearchByEmail(!searchByEmail)}
//                           />
//                         </form>
//                       </>
//                     )}
//                   </th>
//                   <th
//                     className="fw-bold"
//                     style={{
//                       fontSize: "0.8rem",
//                       width: "15%",
//                       textAlign: "center",
//                     }}
//                   >
//                     {searchByCity === false ? (
//                       <>
//                         City
//                         <BsSearch
//                           id="ldeadSeaerchIcon"
//                           style={{ fontSize: "0.6rem", cursor: "pointer" }}
//                           onClick={() => setSearchByCity(!searchByCity)}
//                         />
//                       </>
//                     ) : (
//                       <>
//                         <form onSubmit={submitSearch}>
//                           <input
//                             type="search"
//                             name="clientCity"
//                             // id="leadSearchById"
//                             placeholder="City"
//                             // className="fomr-control"
//                             className="testInput"
//                             onChange={(e) => handleGet(e)}
//                           />
//                           <MdOutlineCancel
//                             // id="ldeadSeaerchIcon"
//                             style={{
//                               fontSize: "1rem",
//                               cursor: "pointer",
//                               // marginLeft: "5px",
//                             }}
//                             onClick={() => setSearchByCity(!searchByCity)}
//                           />
//                         </form>
//                       </>
//                     )}
//                   </th>
//                   <th
//                     className="fw-bold"
//                     style={{
//                       fontSize: "0.8rem",
//                       marginLeft: "3rem",
//                       textAlign: "center",
//                     }}
//                   >
//                     {searchByCountry === false ? (
//                       <>
//                         Country
//                         <BsSearch
//                           id="ldeadSeaerchIcon"
//                           style={{ fontSize: "0.6rem", cursor: "pointer" }}
//                           onClick={() => setSearchByCountry(!searchByCountry)}
//                         />
//                       </>
//                     ) : (
//                       <>
//                         <form onSubmit={submitSearch}>
//                           <input
//                             type="search"
//                             name="clientCountry"
//                             // id="leadSearchById"
//                             placeholder="Country"
//                             // className="fomr-control"
//                             className="testInput"
//                             onChange={(e) => handleGet(e)}
//                           />
//                           <MdOutlineCancel
//                             // id="ldeadSeaerchIcon"
//                             style={{
//                               fontSize: "1rem",
//                               cursor: "pointer",
//                               // marginLeft: "5px",
//                             }}
//                             onClick={() => setSearchByCountry(!searchByCountry)}
//                           />
//                         </form>
//                       </>
//                     )}
//                   </th>
//                   <th
//                     className="fw-bold"
//                     style={{
//                       fontSize: "0.8rem",
//                       marginLeft: "3rem",
//                       textAlign: "center",
//                     }}
//                   >Status</th>
//                   {/* {screenWidth >= breakPoint ? null : (
//                     <th className="fw-bold" style={{ fontSize: "0.9rem" }}>
//                       pnone
//                     </th>
//                   )} */}
//                   <th
//                     className="fw-bold"
//                     style={{
//                       fontSize: "0.9rem",
//                       textAlign: "right",
//                       paddingRight: "0.5rem",
//                     }}
//                   >
//                     {actions === false ? (
//                       <span
//                         onClick={() => {
//                           actions === false
//                             ? setActions(true)
//                             : setActions(false);
//                         }}
//                         style={{ cursor: "pointer" }}
//                       >
//                         ...
//                       </span>
//                     ) : (
//                       <>
//                         <span
//                           onClick={() => setActions(false)}
//                           style={{ cursor: "pointer" }}
//                         >
//                           ...
//                         </span>
//                         <div
//                           className="text-dark bg-white rounded"
//                           id="leadActionsList"
//                         >
//                           <div id="actionItems">
//                             <Link to="#">
//                               <Tooltip title="Delete">
//                                 <MdDeleteOutline
//                                   className="fs-4 text-danger"
//                                   onClick={() => handleShow()}
//                                 />
//                               </Tooltip>
//                             </Link>
//                           </div>
//                           <div id="actionItems">
//                             {/* <FiEdit className="fs-4 text-success" /> */}
//                             <MdDeleteOutline className="fs-4 text-danger" />
//                           </div>
//                           <div id="actionItems">
//                             {/* <FiEye className="fs-4 text-primary" /> */}
//                             <MdDeleteOutline className="fs-4 text-danger" />
//                           </div>
//                         </div>
//                       </>
//                     )}
//                   </th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {(searchBtn.clientName && searchBtn.clientCity) ||
//                 (searchBtn.clientName && searchBtn.clientEmail) ||
//                 (searchBtn.clientName && searchBtn.clientCountry) ||
//                 (searchBtn.clientCity && searchBtn.clientCountry) ||
//                 (searchBtn.clientCity && searchBtn.clientEmail) ||
//                 (searchBtn.clientCity &&
//                   searchBtn.clientName &&
//                   searchBtn.clientEmail)
//                   ? // filterLead
//                     newLeadList
//                       .filter(
//                         (name) =>
//                           (name.clientName === searchBtn.clientName &&
//                             name.clientCity === searchBtn.clientCity) ||
//                           (name.clientName === searchBtn.clientName &&
//                             name.clientEmail === searchBtn.clientEmail) ||
//                           (name.clientName === searchBtn.clientName &&
//                             name.clientCountry === searchBtn.clientCountry) ||
//                           (name.clientCity === searchBtn.clientCity &&
//                             name.clientCountry === searchBtn.clientCountry) ||
//                           (name.clientCity === searchBtn.clientCity &&
//                             name.clientEmail === searchBtn.clientEmail) ||
//                           (name.clientCity === searchBtn.clientCity &&
//                             name.clientName === searchBtn.clientName &&
//                             name.clientEmail === searchBtn.clientEmail)
//                         // name.clientEmail === searchBtn.clientCity ||
//                         // name.clientEmail === searchBtn.clientCountry
//                       )
//                       .map((data, index) => (
//                         <LeadTable
//                           trKey={index}
//                           inputId={data._id}
//                           inputValue={data._id}
//                           handleView={handleView}
//                           handleSelectLead={handleSelectLead}
//                           leadSelected={data.isChecked}
//                           data={data}
//                           clientName={data.clientName}
//                           clientEmail={data.clientEmail}
//                           clientPhone={data.clientPhone}
//                           clientCity={data.clientCity}
//                           clientCountry={data.clientCountry}
//                           leadStatus={data.status}
//                           handleShow={handleShow}
//                           deleted={data.delete}
//                           width={screenWidth}
//                           breakPoint={breakPoint}
//                         />
//                       ))
//                   : filterLead
//                       .slice(pagination.start, pagination.end)
//                       .map((data, index) => (
//                         <LeadTable
//                           trKey={index}
//                           inputId={data._id}
//                           inputValue={data._id}
//                           handleView={handleView}
//                           handleSelectLead={handleSelectLead}
//                           clientName={data.clientName}
//                           clientEmail={data.clientEmail}
//                           clientPhone={data.clientPhone}
//                           clientCity={data.clientCity}
//                           clientCountry={data.clientCountry}
//                           leadStatus={data.status}
//                           handleShow={handleShow}
//                           deleted={data.delete}
//                           width={screenWidth}
//                           breakPoint={breakPoint}
//                         />
//                       ))}
//               </tbody>
//             </table>
//           </div>
//           <div className="my-5">
//             <Pagination
//               showPerPage={showPerPage}
//               onPaginationChange={onPaginationChange}
//               total={filterLead.length}
//             />
//           </div>
//         </Row>
//         {screenWidth >= breakPoint ? (
//           <Row
//             sm={2}
//             className="w-25 mx-2 mb-3 rounded"
//             style={{
//               height: "100%",
//               maxHeight: "90vh",
//               overflowY: "scroll",
//               scrollBehavior: "smooth",
//             }}
//           >
//             <Activity title="Recent Activities" />
//           </Row>
//         ) : (
//           <Row
//             sm={1}
//             className="mx-2"
//             style={{ height: "100%", width: "2rem" }}
//           >
//             <div className="activity-bar">
//               <Tooltip title="Activities" key="activities">
//                 <Link to="#">
//                   <BsFillArrowLeftCircleFill
//                     className="text-white fs-2"
//                     onClick={() => setShowActivity(!showActivity)}
//                     style={{ cursor: "pointer" }}
//                   />
//                 </Link>
//               </Tooltip>
//             </div>
//             <nav
//               className={
//                 showActivity ? "activity-menu active" : "activity-menu"
//               }
//             >
//               <div
//                 className="activity-menu-items"
//                 // onClick={() => setShowActivity(!showActivity)}
//               >
//                 <div className="activitybar-toggle h-1">
//                   <Tooltip title="Close Activities" key="clsActivity">
//                     <Link to="#">
//                       <BsFillArrowRightCircleFill
//                         className="text-primary fs-2"
//                         onClick={() => setShowActivity(!showActivity)}
//                         style={{ cursor: "pointer" }}
//                       />
//                     </Link>
//                   </Tooltip>
//                 </div>
//                 <div style={{ width: "50%" }}>
//                   <Activity
//                     className="activity-text mx-3"
//                     style={{ background: "#000" }}
//                   />
//                 </div>
//               </div>
//             </nav>
//           </Row>
//         )}
//       </div>
//       <Modal
//         show={show}
//         onHide={handleClose}
//         backdrop="static"
//         keyboard={false}
//         closeButton
//       >
//         <Modal.Header closeButton>
//           <Modal.Title className="text-primary">Delete</Modal.Title>
//         </Modal.Header>
//         <Modal.Body>
//           {checked.map((leads) => (
//             <span>
//               You want to delete the lead {leads.clientName} ?{" "}
//               {/* {console.log("select client name", leads.clientName)} */}
//             </span>
//           ))}
//           {console.log("all selected leads", checked)}
//         </Modal.Body>
//         <Modal.Footer>
//           <Tooltip title="Delete">
//             <Delete
//               className="text-danger"
//               onClick={() => {
//                 deleteLead(getId);
//                 // deleteAllLeads();
//                 handleClose();
//               }}
//               style={{ cursor: "pointer" }}
//             />
//           </Tooltip>
//           <Tooltip title="Cancel">
//             <Cancel
//               className="text-primary"
//               onClick={handleClose}
//               style={{ cursor: "pointer" }}
//             />
//           </Tooltip>
//         </Modal.Footer>
//       </Modal>
//     </div>
//   );
// };

// export default LeadList;
