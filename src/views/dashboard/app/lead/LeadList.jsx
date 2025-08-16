// import React, { useState, useEffect } from "react";
// import { useHistory } from "react-router-dom"; // For navigation
// import { getLeadListByOrg } from "../Hook/leadHooks";
// import { Table, Alert, Spinner } from "react-bootstrap";

// const LeadList = () => {
//   const [leads, setLeads] = useState([]);
//   const [filteredLeads, setFilteredLeads] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");
//   const [statusFilter, setStatusFilter] = useState("All");
//   const history = useHistory(); // History for navigation
//   const orgName=localStorage.getItem("orgName");
//   console.log("orgName in lead list",orgName)

//   useEffect(() => {
//     const fetchLeads = async () => {
//       setLoading(true);
//       setError("");
//       try {
//         const response = await getLeadListByOrg();
//         console.log("API Response:", response); // Debug API response
//         const leadData = response?.leads || [];
//         console.log("Lead Data:", leadData); // Log lead data
//         if (Array.isArray(leadData)) {
//           setLeads(leadData);
//           setFilteredLeads(leadData);
//         } else {
//           throw new Error("Invalid response format: Data is not an array.");
//         }
//       } catch (err) {
//         console.error("Error fetching leads:", err);
//         setError(err.message || "Failed to fetch leads. Please try again.");
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchLeads();
//   }, []);

//   const handleFilterChange = (status) => {
//     setStatusFilter(status);
//     console.log("Selected Status Filter:", status); // Debug selected status
//     if (status === "All") {
//       setFilteredLeads(leads);
//     } else {
//       setFilteredLeads(leads.filter((lead) => lead.status === status));
//     }
//   };

//   const handleRowClick = (id) => {
//     console.log("Navigating to Lead Details for ID:", id);
//     localStorage.setItem("leadId",id)
//     console.log("id set in local storage",id)
//     history.push(`/${orgName}/dashboard/lead/about-lead/${id}`); // Navigate to lead detail page
//   };

//   return (
//     <div className="lead-list">
//       <h3>Lead List</h3>
//       {error && <Alert variant="danger">{error}</Alert>}
//       {loading && (
//         <div className="text-center">
//           <Spinner animation="border" />
//         </div>
//       )}
//       {!loading && (
//         <>
//           <div className="d-flex justify-content-between align-items-center mb-3">
//             <div>
//               <label>Status Filter: </label>
//               <select
//                 value={statusFilter}
//                 onChange={(e) => handleFilterChange(e.target.value)}
//                 className="ml-2"
//               >
//                 <option value="All">All</option>
//                 <option value="New">New</option>
//                 <option value="In Progress">In Progress</option>
//                 <option value="Closed">Closed</option>
//               </select>
//             </div>
//           </div>
//           <Table striped bordered hover>
//             <thead>
//               <tr>
//                 <th>Title</th>
//                 <th>Client Email</th>
//                 <th>Follow Up Date</th>
//                 <th>Lead Score</th>
//                 <th>Next Action</th>
//                 <th>Priority</th>
//                 <th>Stage</th>
//                 <th>Status</th>
//                 <th>Lead ID</th>
//               </tr>
//             </thead>
//             <tbody>
//               {filteredLeads.length > 0 ? (
//                 filteredLeads.map((lead) => {
//                   console.log("Mapping Lead:", lead); // Log each lead being mapped
//                   return (
//                     <tr
//                       key={lead._id}
//                       onClick={() => handleRowClick(lead._id)} // Row click handler
//                       style={{ cursor: "pointer" }}
//                     >
//                       <td>{lead.title || "N/A"}</td>
//                       <td>{lead.client?.email || "N/A"}</td>
//                       <td>
//                         {lead.followUpDate
//                           ? new Date(lead.followUpDate).toLocaleDateString()
//                           : "N/A"}
//                       </td>
//                       <td>{lead.leadScore || "N/A"}</td>
//                       <td>{lead.nextAction || "N/A"}</td>
//                       <td>{lead.priority || "N/A"}</td>
//                       <td>{lead.stage || "N/A"}</td>
//                       <td>{lead.status || "N/A"}</td>
//                       <td>{lead.LeadId || "N/A"}</td>
//                     </tr>
//                   );
//                 })
//               ) : (
//                 <tr>
//                   <td colSpan="9" className="text-center">
//                     No leads to display.
//                   </td>
//                 </tr>
//               )}
//             </tbody>
//           </Table>
//           {/*table to fetch all leads*/}
         
//         </>
//       )}
//     </div>
//   );
// };

// export default LeadList;
