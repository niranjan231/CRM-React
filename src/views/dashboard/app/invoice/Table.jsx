import React from "react";
import { Row, Col } from "react-bootstrap";

export default function Table({ list, subTotal, init, Tax, Total }) {
  return (
    <>
      <div className="table-responsive">
        <table width="100%" className="table rounded" style={{ textAlign: "left" }}>
          <thead className="my-3" style={{ background: "#f3f4f6" }}>
            <tr className="p-1">
              {/* <td className="fw-bold" style={{fontSize: "1.2rem"}}>S.No</td> */}
              <td className=" w-50" style={{ fontSize: "1.2rem" }}>
                Description
              </td>
              <td
                className=""
                style={{ textAlign: "right", fontSize: "1.2rem" }}
              >
                Quantity
              </td>
              <td
                className=""
                style={{ textAlign: "right", fontSize: "1.2rem" }}
              >
                Price
              </td>
              <td
                className=""
                style={{ textAlign: "right", fontSize: "1.2rem" }}
              >
                Amount
              </td>
            </tr>
          </thead>
          {init.map((item, id) => (
            <React.Fragment key={id}>
              <tbody
                className="border-0"
                style={{ textAlign: "left", fontSize: "1.3rem" }}
              >
                <tr className="border-bottom-dark" style={{ fontSize: "1rem" }}>
                  {/* <td className="py-2 w-80">1</td> */}
                  <td className="py-2">
                    {item.itemName}
                    <br />
                    {item.description}
                  </td>
                  <td className="py-2" style={{ textAlign: "right" }}>
                    {item.quantity}
                  </td>
                  <td className="py-2" style={{ textAlign: "right" }}>
                    {item.unitPrice}
                  </td>
                  <td className="py-2" style={{ textAlign: "right" }}>
                    {item.quantity * item.unitPrice}
                  </td>
                </tr>
              </tbody>
            </React.Fragment>
          ))}
        </table>
      </div>

      {/* <Row className="my-5 py-3 border-2 border-top border-bottom" style={{textAlign: "right"}}> */}
      {/* <div>
        <p className="fw-bold px-3" style={{fontSize: "1.5rem", marginLeft: "50%", textAlign: "right"}}>
          subTotal <p className="text-secondary" style={{fontSize: "1rem"}}>$ {subTotal.toLocaleString()}</p>
        </p>
        </div> */}
      {/* <Row className="" style={{width: "35%", marginLeft: "70%"}}>
          <Col style={{}}>
            <p>subTotal</p>
          </Col>
          <Col>
            <p> ${subTotal}</p>
          </Col>
        </Row>
        <Row className="" style={{width: "35%", marginLeft: "70%"}}>
          <Col style={{}}>
            <p>Tax</p>
          </Col>
          <Col>
            <p> ${Tax}</p>
          </Col>
        </Row>
        <Row className="" style={{width: "35%", marginLeft: "70%"}}>
          <Col style={{}}>
            <p>Total</p>
          </Col>
          <Col>
            <p> ${Total}</p>
          </Col>
        </Row> */}
      {/* </Row> */}
    </>
  );
}
