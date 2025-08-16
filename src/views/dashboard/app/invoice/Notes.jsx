import { Row } from "react-bootstrap";

export default function Notes({ notes }) {
  return (
    <>
      <Row className="mb-5 border-top mt-2" style={{}}>
        <p className="fw-bold pt-5" style={{fontSize:"1rem"}}>Remark: </p>
        <p className="" style={{}}>{notes}</p>
      </Row>
    </>
  )
}
