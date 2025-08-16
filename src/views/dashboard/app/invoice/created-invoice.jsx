import React, { useEffect, useState } from 'react'
import { Col, Form, Row } from 'react-bootstrap'

const CreateInvoice = ({ form, firmDetails, firmAdd, clientDetails, clientAdd, items, currency, terms }) => {

  const tax = (10 / 100) * form.subTotal;
  const [taxObj, setTaxObj] = useState({});
  const [taxName, setTaxName] = useState("");

  useEffect(() => {
    setTaxObj(form.tax);
  });

  // useEffect(() => {
  //   setTaxName(Object.values(taxObj));
  // });

  useEffect(() => {
    setTimeout(() => {
      setTaxName(Object.keys(taxObj));
    }, 1000)
  }, [taxName]);

  const dummyArray = [
    {
      itemName: "Item 1",
      quantity: 12,
      unitPrice: 12,
      description: "item 1 desc"
    },
    {
      itemName: "Item 2",
      quantity: 12,
      unitPrice: 12,
      description: "item 2 desc"
    },
    {
      itemName: "Item 3",
      quantity: 12,
      unitPrice: 12,
      description: "item 3 desc"
    },
    {
      itemName: "Item 4",
      quantity: 12,
      unitPrice: 12,
      description: "item 4 desc"
    },
    {
      itemName: "Item 5",
      quantity: 12,
      unitPrice: 12,
      description: "item 5 desc"
    },
    {
      itemName: "Item 6",
      quantity: 12,
      unitPrice: 12,
      description: "item 6 desc"
    },
    {
      itemName: "Item 7",
      quantity: 12,
      unitPrice: 12,
      description: "item 7 desc"
    },
    {
      itemName: "Item 8",
      quantity: 12,
      unitPrice: 12,
      description: "item 8 desc"
    },
  ]

  const url = "https://d1csarkz8obe9u.cloudfront.net/posterpreviews/business-logo-design-template-78655edda18bc1196ab28760f1535baa_screen.jpg?ts=1617645324";

  // const url = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTdxbLffjPz9cZGFO7Gg6Kmw_kW01jUOrStpNsnSRzox4LHm7JLWNQ257uDZI92UASeGn0&usqp=CAU";
  const format = (dateString) => {
    const options = { day: "numeric", month: "numeric", year: "numeric" };
    return new Date(dateString).toLocaleDateString(undefined, options);
  }

  const amount = items.reduce((prev, curr) => prev + curr.quantity * curr.unitPrice, 0)

  return (
    <div className="pt-5 pb-0 m-0">
      <Row className="mx-2 mb-2 pb-2" style={{ borderBottom: "1px solid #c8c9ca" }}>
        <Col className="w-50  m-0 p-0">
          <img src={url} alt="logo" style={{ width: "25%", height: "100%" }} />
        </Col>
        <Col className="w-50 m-0 p-0 text-end">
          <h1 className='fw-semibold text-primary'>Invoice</h1>
          <div className='fs-4' style={{ display: !form.invoiceNumber && 'none' }}>#{form.invoiceNumber}</div>
        </Col>
      </Row>
      <Row className="mx-2 pb-2">
        <Col sm={6} className="w-50 p-0">
          <div className="my-2">
            <Row className="mx-1">
              <span className="m-0 p-0 fw-semibold" style={{ fontSize: "0.8rem" }}>From </span>
            </Row>
          </div>
          <div className="my-2">
            <Row className="mx-1">
              <span className="m-0 p-0 fs-5">{firmDetails === undefined || firmDetails.name === undefined ? '' : firmDetails.name}</span>
              <span className="m-0 p-0">{firmDetails === undefined || firmDetails.email === undefined ? '' : firmDetails.email}</span>
              <p className="m-0 p-0 mt-2">{firmDetails === undefined || firmAdd === undefined || firmAdd.address1 === undefined ? '' : firmAdd.address1}</p>
              <p className="m-0 p-0">{firmAdd === undefined || firmAdd.address2 === undefined ? '' : firmAdd.address2}</p>
              <p className="m-0 p-0">
                {
                  `${firmAdd === undefined || firmAdd.city === undefined ? '' : `${firmAdd.city}, `} 
                  ${firmAdd === undefined || firmAdd.state === undefined ? '' : `${firmAdd.state}, `} 
                  ${firmAdd === undefined || firmAdd.country === undefined ? '' : `${firmAdd.country}, `} 
                  ${firmAdd === undefined || firmAdd.pinCode === undefined ? '' : `${firmAdd.pinCode}, `}`
                }
              </p>
            </Row>
          </div>
        </Col>
        <Col sm={6} className="w-50 p-0 text-end">
          <div className="my-2">
            <Row className="mx-1">
              <span className="m-0 p-0 fw-semibold" style={{ fontSize: "0.8rem" }}>To </span>
            </Row>
          </div>
          <div className="my-2">
            <Row className="mx-1">
              <span className="m-0 p-0 fs-5">{`${clientDetails.firstName === undefined ? '' : clientDetails.firstName} ${clientDetails.lastName === undefined ? '' : clientDetails.lastName}`}</span>
              <span className="m-0 p-0">{clientDetails.email === undefined ? '' : clientDetails.email} </span>
              <p className="m-0 p-0 mt-2">{clientAdd === undefined || clientAdd.address1 === undefined ? '' : clientAdd.address1}</p>
              <p className="m-0 p-0">{clientAdd === undefined || clientAdd.address2 === undefined ? '' : clientAdd.address2}</p>
              <p className="m-0 p-0">
                {
                  `${clientAdd === undefined || clientAdd.city === undefined ? '' : `${clientAdd.city}, `} 
                  ${clientAdd === undefined || clientAdd.state === undefined ? '' : `${clientAdd.state}, `} 
                  ${clientAdd === undefined || clientAdd.country === undefined ? '' : `${clientAdd.country}, `} 
                  ${clientAdd === undefined || clientAdd.pinCode === undefined ? '' : `${clientAdd.pinCode}, `}`
                }
              </p>
            </Row>
          </div>
        </Col>
      </Row>
      <div className="mx-2 my-2" style={{ border: "1px solid #c8c9ca", borderRadius: "5px" }}>
        <Row className="mx-1 py-2">
          <Col className="w-50 text-start"><span className="m-0 p-0 fw-semibold ">Invoice Date: </span>{format(form.invoiceDate)}</Col>
          <Col className="w-50  text-end"><span className="m-0 p-0 fw-semibold ">Due Date: </span>{format(form.dueDate)}</Col>
        </Row>
      </div>
      <div className="mx-2 py-3">
        <span className="m-0 p-0 fw-semibold" style={{ fontSize: "0.8rem" }}>Item Details</span>
        <table className="w-100 mt-2">
          <thead className="bg-primary p-2 fs-5 text-white w-100" style={{ borderBottom: "1px solid #c8c9ca", borderRadius: "10px 0 10px 0" }}>
            <th className="ps-2 w-50" style={{ borderRadius: "5px 0 0 0" }}>Item</th>
            <th style={{ width: "15%" }}>Quantity</th>
            <th className="text-center" style={{ width: "15%" }}>Price</th>
            <th className="text-end pe-2" style={{ width: "15%", overflowX: "scroll", borderRadius: "0 5px 0 0" }}>Amount</th>
          </thead>
          <tbody>
            {items.map((data, i) => (
              <>
                <tr key={i}>
                  <td className="ps-2">{data.itemName}</td>
                  <td>{data.quantity}</td>
                  <td className="text-center">{data.unitPrice}</td>
                  <td className="text-end pe-2">{data.quantity * data.unitPrice}</td>
                </tr>
                <tr key={i} className="" style={{ borderBottom: "1px solid #c8c9ca" }}>
                  <td className="ps-2 pb-2 pe-4 w-25" style={{ width: "200px", maxWidth: "200px" }}>
                    {data.description}
                  </td>
                </tr>
              </>
            ))}
          </tbody>
        </table>
      </div>
      <div className="mx-2 pb-3" style={{ borderBottom: "1px solid #c8c9ca" }}>
        <Row>
          <Col sm={12} className="text-end pe-4">
            <Row>
              <Col sm={12} md={4} className=" fw-semibold" style={{ width: "80%" }}>Subtotal</Col>
              <Col sm={12} md={8} className="" style={{ width: "20%" }}>{form.currency} {amount}</Col>
            </Row>
            <Row>
              <Col sm={12} md={4} className=" fw-semibold" style={{ width: "80%" }}>{taxName}</Col>
              <Col sm={12} md={8} className="" style={{ width: "20%" }}>{form.currency} {tax}</Col>
            </Row>
            <Row className="text-primary">
              <Col sm={12} md={4} className=" fw-semibold" style={{ width: "80%" }}>Total</Col>
              <Col sm={12} md={8} className="" style={{ width: "20%" }}>{form.currency} {form.total}</Col>
            </Row>
          </Col>
        </Row>
      </div>
      <div className="mx-2 py-3" style={{ borderBottom: "1px solid #c8c9ca" }}>
        <Row className="mx-2 pb-3" style={{ borderBottom: "1px solid #c8c9ca", display: form.remark === undefined && 'none' }}>
          <span className="m-0 p-0 fw-semibold">Remark: </span>
          <div className="m-0 p-0 my-2">{form.remark}</div>
        </Row>
        <Row className="m-2" style={{ display: form.notes === undefined && 'none' }}>
          <span className="m-0 p-0 fw-semibold">Note: </span>
          <div className="m-0 p-0 my-2">{form.notes}</div>
        </Row>
        <Row className="mx-2 pb-3">
          <span className="m-0 p-0 fw-semibold">Terms & Conditions:</span>
          <ul className="mx-0">
            {/* {
              terms.map((term, i) => (
                <li className="my-2 px-2"> {term}</li>
              ))
            } */}
          </ul>
        </Row>
        <Row className="mt-5 mx-2 mb-0 text-secondary text-center" style={{ bottom: 0 }}>
          <div className="m-0 p-0 my-2">This is a computer generated invoice and does not require any physical signature.</div>
        </Row>
      </div>
    </div>
  )
}

export default CreateInvoice