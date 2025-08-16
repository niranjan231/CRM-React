import { Row, Col } from "react-bootstrap"
export default function ClientDetails({ clientName, clientEmail, clientAddress }) {
  return (
    <>
      <Row className="d-flex" style={{marginTop: "10%",textAlign: "left", flexDirection: "column"}}>
        <Col>
        <p className="text-secondary" style={{fontSize: "1rem"}}>BILL TO:</p>
        <p className="fw-bold d-flex text-dark" style={{marginTop: "%",flexDirection: "row", fontSize:"1rem", textAlign: "right"}}>
          {clientName}
        </p>
        <p style={{fontSize: "0.8rem", marginTop: "-5%", marginLeft: ""}}>{clientEmail}</p>
        {/* </Col

        <Col> */}
        <p className="d-flex float-start  text-dark" style={{marginTop: "-5%",flexDirection: "row", fontSize:"0.9rem"}}>
          {clientAddress}
        </p>
        </Col>
      </Row>

    </>
  )
}
