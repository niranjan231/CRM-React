// import React, { useState } from "react";
// import { Row, Col, Form, Button } from "react-bootstrap";
// import Card from "../../../../components/Card";
// import TimezoneSelect from "react-timezone-select";

// const UpdateLead = ({
//   singleLead,
//   allFirms,
//   orgDept,
//   allAssignees,
//   allStages,
//   formatToMMDDYYYY,
//   handleChange,
//   handleChangePipeline,
//   handleInputChangeAssignee,
//   handleOptionClickAssignee,
//   setFormStep,
//   formStep,
//   handleSubmit,
//   setIsOpenAssigneeList,
//   isOpenAssigneeList,
//   filteredAssigneeOptions,
//   setOrganizationName,
//   setOrgEmail,
//   setOrgPhone,
//   setOrgLineOne,
//   setOrgLineTwo,
//   assignedTo,
//   organizationName,
//   orgEmail,
//   orgPhone,
//   orgLineOne,
//   orgLineTwo,
//   selectedTimezone,
//   setSelectedTimezone,
//   disabledBtn,
// }) => {
//   return (
//     <div>
//       <div className="content">
//         <Row>
//           <Col>
//             <form onSubmit={handleSubmit}>
//               <Col>
//                 {formStep === 1 ? (
//                   <Card>
//                     <Card.Header>
//                       <div className="header-title">
//                         <h4 className="card-title text-primary fw-bold">
//                           General Information
//                         </h4>
//                       </div>
//                     </Card.Header>
//                     <Card.Body>
//                       <Row>
//                         <Col className="mt-3" sm={12} md={6} lg={4}>
//                           <Form.Label htmlFor="title">Title</Form.Label>
//                           <Form.Control
//                             type="text"
//                             className="border border-primary"
//                             defaultValue={singleLead.title}
//                             name="title"
//                             onChange={handleChange}
//                           />
//                         </Col>
//                         <Col className="mt-3" sm={12} md={6} lg={4}>
//                           <Form.Group>
//                             <Form.Label htmlFor="firm">Firm</Form.Label>
//                             <Form.Select
//                               name="firmId"
//                               onChange={handleChange}
//                               className="w-100 p-2 bg-white border border-primary"
//                               style={{ borderRadius: "5px" }}
//                             >
//                               <option>Select Firm</option>
//                               {allFirms.map((firm) => (
//                                 <option value={firm._id} key={firm._id}>
//                                   {firm.FirmName}
//                                 </option>
//                               ))}
//                             </Form.Select>
//                           </Form.Group>
//                         </Col>
//                         <Col className="mt-3" sm={12} md={6} lg={4}>
//                           <Form.Group>
//                             <Form.Label>Pipeline</Form.Label>
//                             <Form.Select
//                               defaultValue={singleLead.department}
//                               onChange={handleChangePipeline}
//                               className="w-100 p-2 bg-white border border-primary"
//                               style={{ borderRadius: "5px" }}
//                             >
//                               <option>Select Pipeline</option>
//                               {orgDept.length > 0
//                                 ? orgDept.map((data, index) =>
//                                     data.length > 0 ? (
//                                       <option key={index}>{data}</option>
//                                     ) : null
//                                   )
//                                 : (
//                                   <option>No Pipeline Found</option>
//                                 )}
//                             </Form.Select>
//                           </Form.Group>
//                         </Col>
//                       </Row>
//                       <Row>
//                         <Col className="mt-3" sm={12} md={6} lg={4}>
//                           <Form.Group style={{ position: "relative" }}>
//                             <Form.Label htmlFor="assignTo">Assign To</Form.Label>
//                             <input
//                               type="text"
//                               id="autocomplete-state"
//                               className="mt-1 p-2 w-100 border border-primary"
//                               value={assignedTo}
//                               name="assignTo"
//                               placeholder="Select Assignee"
//                               onChange={handleInputChangeAssignee}
//                               onClick={() => setIsOpenAssigneeList(true)}
//                               autoComplete="off"
//                               style={{ borderRadius: "5px" }}
//                               required
//                             />
//                             {isOpenAssigneeList && (
//                               <div
//                                 style={{
//                                   maxHeight: "15rem",
//                                   position: "absolute",
//                                   top: "4.5rem",
//                                   width: "100%",
//                                   zIndex: "999",
//                                   border: "black",
//                                   background: "white",
//                                   overflowY: "scroll",
//                                 }}
//                                 className="border px-3 py-2 border-2 d-flex flex-column"
//                               >
//                                 {allAssignees.length > 0 ? (
//                                   filteredAssigneeOptions.length > 0 ? (
//                                     filteredAssigneeOptions.map((option, i) => (
//                                       <div
//                                         className="mt-2 cursor-pointer"
//                                         onClick={() =>
//                                           handleOptionClickAssignee(option)
//                                         }
//                                         key={i}
//                                       >
//                                         {option?.firstName} {option?.lastName}
//                                       </div>
//                                     ))
//                                   ) : (
//                                     <div className="mt-2">No match found</div>
//                                   )
//                                 ) : (
//                                   <div className="mt-2">
//                                     No assignees found
//                                   </div>
//                                 )}
//                               </div>
//                             )}
//                           </Form.Group>
//                         </Col>
//                         <Col className="mt-3" sm={12} md={6} lg={4}>
//                           <Form.Group>
//                             <Form.Label htmlFor="stage">Stage</Form.Label>
//                             <Form.Select
//                               name="stage"
//                               onChange={handleChange}
//                               defaultValue={singleLead.stage}
//                               className="border border-primary"
//                             >
//                               <option>{singleLead.stage}</option>
//                               {allStages.map((data, index) => (
//                                 <option key={index}>{data}</option>
//                               ))}
//                             </Form.Select>
//                           </Form.Group>
//                         </Col>
//                         <Col className="mt-3" sm={12} md={6} lg={4}>
//                           <Form.Group>
//                             <Form.Label htmlFor="estimatedWorth">
//                               Estimated Worth
//                             </Form.Label>
//                             <Form.Control
//                               type="text"
//                               name="estimatedWorth"
//                               defaultValue={singleLead.estimatedWorth}
//                               className="border border-primary"
//                               onChange={handleChange}
//                             />
//                           </Form.Group>
//                         </Col>
//                       </Row>
//                     </Card.Body>
//                   </Card>
//                 ) : formStep === 4 ? (
//                   <Card>
//                     <Card.Header>
//                       <div className="header-title">
//                         <h4 className="card-title text-primary fw-bold">
//                           Description
//                         </h4>
//                       </div>
//                     </Card.Header>
//                     <Card.Body>
//                       <Row className="mt-3">
//                         <Form.Group>
//                           <Form.Label>Description</Form.Label>
//                           <Form.Control
//                             as="textarea"
//                             rows="5"
//                             name="description"
//                             defaultValue={singleLead.description || ""}
//                             className="border border-primary"
//                             onChange={handleChange}
//                           />
//                         </Form.Group>
//                       </Row>
//                     </Card.Body>
//                   </Card>
//                 ) : null}
//               </Col>
//               <div className="pt-5 d-flex justify-content-center align-items-center bg-white rounded p-2">
//                 {formStep !== 1 && (
//                   <span
//                     className="bg-primary text-white text-center fs-5 w-5 py-1 px-3"
//                     onClick={() => setFormStep(formStep - 1)}
//                     style={{
//                       minWidth: "100px",
//                       cursor: "pointer",
//                       borderRadius: "5px",
//                     }}
//                   >
//                     Previous
//                   </span>
//                 )}
//                 {formStep === 4 ? (
//                   <Button
//                     type="submit"
//                     variant={disabledBtn ? "secondary" : "primary"}
//                     className="text-white fs-5 px-4 ms-3"
//                     disabled={disabledBtn}
//                     style={{ padding: "3px" }}
//                   >
//                     Update
//                   </Button>
//                 ) : (
//                   <span
//                     className="bg-primary text-white text-center fs-5 w-5 py-1 px-3"
//                     onClick={() => setFormStep(formStep + 1)}
//                     onMouseOver={handleChange}
//                     style={{
//                       minWidth: "100px",
//                       cursor: "pointer",
//                       borderRadius: "5px",
//                     }}
//                   >
//                     Next
//                   </span>
//                 )}
//               </div>
//             </form>
//           </Col>
//         </Row>
//       </div>
//     </div>
//   );
// };

// export default UpdateLead;
