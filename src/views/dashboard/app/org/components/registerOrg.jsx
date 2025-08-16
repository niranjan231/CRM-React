import React from 'react'
import { Col, Row, Form, Card, Button } from "react-bootstrap";
const RegisterOrg = () => {
  return (
    <div>
       <Card.Footer>
                    <div className="mt-5 d-flex justify-content-end align-items-end w-100 ">
                      <Button type="submit" className="w-5 mx-3">
                        Register
                      </Button>
                    </div>
                  </Card.Footer>
    </div>
  )
}

export default RegisterOrg;
