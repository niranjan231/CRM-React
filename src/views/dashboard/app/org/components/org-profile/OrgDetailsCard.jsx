// import React from 'react'
// import useOrgStore from '../../../store/orgStore/orgStore'
// import {Card,Row,Col} from "react-bootstrap"
// const OrgDetailsCard = ({address,orgCity,orgName,contactEmail,orgPhone,userCount,logo,billingPlan,modules}) => {

//   console.log("orgcity",orgCity)
//   return (
//     <div>

//  <Row className="mt-4">
//         <Col sm={6}>
//           <Card className="shadow-sm">
//             <Card.Header className="bg-primary text-white">Details</Card.Header>
//             <Card.Body>
//               <p><strong>Email:</strong> {contactEmail}</p>
//               <p><strong>Name:</strong> {orgName}</p>
//               <p><strong>Address:</strong> {address}</p>
//                <p><strong>Phone:</strong> {orgPhone}</p>
//             </Card.Body>
//           </Card>
//         </Col>
//         <Col sm={6}>
//           <Card className="shadow-sm">
//             <Card.Header className="bg-primary text-white">Statistics</Card.Header>
//             <Card.Body>
//               <p><strong>Total Users:</strong> {userCount}</p>
//               <p><strong>Modules:</strong> 8</p>

//             </Card.Body>
//           </Card>
//         </Col>
//         <Col sm={6}>
//           <Card className="shadow-sm">
//             <Card.Header className="bg-primary text-white">Billing Plan</Card.Header>
//             <Card.Body>
//               <p><strong>Billing Cycle:</strong> {userCount}</p>
//               <p><strong>Max Storage(in GB):</strong> 8</p>
//               <p><strong>Max users:</strong> 5</p>
//                 <p><strong>Price:</strong> 5</p>
//                   <p><strong>Trial Days:</strong> 5</p>
//             </Card.Body>
//           </Card>
//         </Col>

//       </Row>
//     </div>

//   )
// }

// export default OrgDetailsCard
// {/*component to show organsation details*/}
// import React from 'react'
// import { Card, Row, Col } from "react-bootstrap"

// const OrgDetailsCard = ({
//   address,
//   orgCity,
//   orgName,
//   contactEmail,
//   orgPhone,
//   userCount,
//   logo,
//   billingPlan,
//   modules
// }) => {

//   const {
//     billingCycle = "N/A",
//     maxStorageGB = "N/A",
//     maxUsers = "N/A",
//     price = "N/A",
//     trialDays = "N/A",
//     name: planName = "N/A"
//   } = billingPlan || {};

//   return (
//     <div className='mb-3 bg-danger '>
//       <Row className="bg-success h-[60%]">
//         {/* Org Basic Details */}
//         <Col sm={6}>
//           <Card className="shadow-sm">
//             <Card.Header className="bg-primary text-white">Details</Card.Header>
//             <Card.Body>
//               <p><strong>Email:</strong> {contactEmail}</p>
//               <p><strong>Name:</strong> {orgName}</p>
//               <p><strong>Address:</strong> {address}</p>
//               <p><strong>Phone:</strong> {orgPhone}</p>
//               <p><strong>City:</strong> {orgCity}</p>
//             </Card.Body>
//           </Card>
//         </Col>

//         {/* Statistics */}
//         <Col sm={6}>
//           <Card className="shadow-sm">
//             <Card.Header className="bg-primary text-white">Statistics</Card.Header>
//             <Card.Body>
//               <p><strong>Total Users:</strong> {userCount}</p>
//               <p><strong>Total Modules:</strong> {modules?.length || 0}</p>
//               {/* <p><strong>Modules List:</strong></p> */}
//               {/* <ul>
//                 {modules?.map((mod, index) => (
//                   <li key={index}>{mod}</li>
//                 ))}
//               </ul> */}
//             </Card.Body>
//           </Card>
//         </Col>

//         {/* Billing Plan */}
//         <Col sm={6}>
//           <Card className="shadow-sm">
//             <Card.Header className="bg-primary text-white">Billing Plan</Card.Header>
//             <Card.Body>
//               <p><strong>Plan Name:</strong> {planName}</p>
//               <p><strong>Billing Cycle:</strong> {billingCycle}</p>
//               <p><strong>Max Storage (in GB):</strong> {maxStorageGB}</p>
//               <p><strong>Max Users:</strong> {maxUsers}</p>
//               <p><strong>Price:</strong> ₹{price}</p>
//               <p><strong>Trial Days:</strong> {trialDays}</p>
//             </Card.Body>
//           </Card>
//         </Col>
//       </Row>
//     </div>
//   )
// }

// export default OrgDetailsCard
// import React from 'react'
// import { Card, Row, Col } from "react-bootstrap"

// const OrgDetailsCard = ({
//   address,
//   orgCity,
//   orgName,
//   contactEmail,
//   orgPhone,
//   userCount,
//   logo,
//   billingPlan,
//   modules
// }) => {

//   const {
//     billingCycle = "N/A",
//     maxStorageGB = "N/A",
//     maxUsers = "N/A",
//     price = "N/A",
//     trialDays = "N/A",
//     name: planName = "N/A"
//   } = billingPlan || {};

//   return (
//     <div className="p-3 bg-danger">
//       <div className="p-3 bg-success rounded ">
//         <Row className="g-3 ">
//           {/* Org Basic Details */}
//           <Col sm={6}>
//             <Card className="shadow-sm">
//               <Card.Header className="bg-primary text-white">Details</Card.Header>
//               <Card.Body>
//                 <p><strong>Email:</strong> {contactEmail}</p>
//                 <p><strong>Name:</strong> {orgName}</p>
//                 <p><strong>Address:</strong> {address}</p>
//                 <p><strong>Phone:</strong> {orgPhone}</p>
//                 <p><strong>City:</strong> {orgCity}</p>
//               </Card.Body>
//             </Card>
//           </Col>

//           {/* Statistics */}
//           <Col sm={6}>
//             <Card className="shadow-sm">
//               <Card.Header className="bg-primary text-white">Statistics</Card.Header>
//               <Card.Body>
//                 <p><strong>Total Users:</strong> {userCount}</p>
//                 <p><strong>Total Modules:</strong> {modules?.length || 0}</p>
//               </Card.Body>
//             </Card>
//           </Col>

//           {/* Billing Plan */}
//           <Col sm={6}>
//             <Card className="shadow-sm">
//               <Card.Header className="bg-primary text-white">Billing Plan</Card.Header>
//               <Card.Body>
//                 <p><strong>Plan Name:</strong> {planName}</p>
//                 <p><strong>Billing Cycle:</strong> {billingCycle}</p>
//                 <p><strong>Max Storage (in GB):</strong> {maxStorageGB}</p>
//                 <p><strong>Max Users:</strong> {maxUsers}</p>
//                 <p><strong>Price:</strong> ₹{price}</p>
//                 <p><strong>Trial Days:</strong> {trialDays}</p>
//               </Card.Body>
//             </Card>
//           </Col>
//         </Row>
//       </div>
//     </div>
//   )
// }

// export default OrgDetailsCard
import React from "react";
import { Card, Row, Col, Container } from "react-bootstrap";

const OrgDetailsCard = ({
  address,
  orgCity,
  orgName,
  contactEmail,
  orgPhone,
  userCount,
  logo,
  billingPlan,
  modules,
  owner,
}) => {
  const {
    billingCycle = "N/A",
    maxStorageGB = "N/A",
    maxUsers = "N/A",
    price = "N/A",
    trialDays = "N/A",
    name: planName = "N/A",
  } = billingPlan || {};

  return (
    // <Container fluid className="px-3 absolute  mb-20 bg-danger form-wrapper">
    //   {" "}
    //   {/* ✅ Added Bootstrap container */}
    //   <Row className="g-4 form-css ">
    //     {/* Org Basic Details */}
    //     <Col md={6}>
    //       <Card className="shadow-sm h-100">
    //         <Card.Header className="bg-primary text-white">Details</Card.Header>
    //         <Card.Body>
    //           <p>
    //             <strong>Email:</strong> {contactEmail}
    //           </p>
    //           <p>
    //             <strong>Name:</strong> {orgName}
    //           </p>
    //           <p>
    //             <strong>Address:</strong> {address}
    //           </p>
    //           <p>
    //             <strong>Phone:</strong> {orgPhone}
    //           </p>
    //           <p>
    //             <strong>City:</strong> {orgCity}
    //           </p>
    //         </Card.Body>
    //       </Card>
    //     </Col>

    //     {/* Statistics */}
    //     <Col md={6}>
    //       <Card className="shadow-sm h-100">
    //         <Card.Header className="bg-primary text-white">
    //           Statistics
    //         </Card.Header>
    //         <Card.Body>
    //           <p>
    //             <strong>Total Users:</strong> {userCount}
    //           </p>
    //           <p>
    //             <strong>Total Modules:</strong> {modules?.length || 0}
    //           </p>
    //         </Card.Body>
    //       </Card>
    //     </Col>

    //     {/* Billing Plan */}
    //     {owner && (
    //       <Col md={6}>
    //         <Card className="shadow-sm h-100">
    //           <Card.Header className="bg-primary text-white">
    //             Billing Plan
    //           </Card.Header>
    //           <Card.Body>
    //             <p>
    //               <strong>Plan Name:</strong> {planName}
    //             </p>
    //             <p>
    //               <strong>Billing Cycle:</strong> {billingCycle}
    //             </p>
    //             <p>
    //               <strong>Max Storage (in GB):</strong> {maxStorageGB}
    //             </p>
    //             <p>
    //               <strong>Max Users:</strong> {maxUsers}
    //             </p>
    //             <p>
    //               <strong>Price:</strong> ₹{price}
    //             </p>
    //             <p>
    //               <strong>Trial Days:</strong> {trialDays}
    //             </p>
    //           </Card.Body>
    //         </Card>
    //       </Col>
    //     )}
    //   </Row>
    // </Container>
    <div className="px-3 mb-20  form-wrapper" 
     style={{
       height: '400px',
       width: '100%', 
       overflowY: 'auto', 
       overflowX: 'hidden'
     }}>
  <div className="row g-4 form-css">
    {/* Org Basic Details */}
    <div className="col-md-6">
      <div className="card shadow-sm h-100">
        <div className="card-header bg-primary text-white">Details</div>
        <div className="card-body">
          <p>
            <strong>Email:</strong> {contactEmail}
          </p>
          <p>
            <strong>Name:</strong> {orgName}
          </p>
          <p>
            <strong>Address:</strong> {address}
          </p>
          <p>
            <strong>Phone:</strong> {orgPhone}
          </p>
          <p>
            <strong>City:</strong> {orgCity}
          </p>
        </div>
      </div>
    </div>

    {/* Statistics */}
    <div className="col-md-6">
      <div className="card shadow-sm h-100">
        <div className="card-header bg-primary text-white">
          Statistics
        </div>
        <div className="card-body">
          <p>
            <strong>Total Users:</strong> {userCount}
          </p>
          <p>
            <strong>Total Modules:</strong> {modules?.length || 0}
          </p>
        </div>
      </div>
    </div>

    {/* Billing Plan */}
    {owner && (
      <div className="col-md-6">
        <div className="card shadow-sm h-100">
          <div className="card-header bg-primary text-white">
            Billing Plan
          </div>
          <div className="card-body">
            <p>
              <strong>Plan Name:</strong> {planName}
            </p>
            <p>
              <strong>Billing Cycle:</strong> {billingCycle}
            </p>
            <p>
              <strong>Max Storage (in GB):</strong> {maxStorageGB}
            </p>
            <p>
              <strong>Max Users:</strong> {maxUsers}
            </p>
            <p>
              <strong>Price:</strong> ₹{price}
            </p>
            <p>
              <strong>Trial Days:</strong> {trialDays}
            </p>
          </div>
        </div>
      </div>
    )}
  </div>
</div>
  );
};

export default OrgDetailsCard;
