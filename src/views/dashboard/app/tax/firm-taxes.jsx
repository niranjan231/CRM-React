import { Tooltip } from '@material-ui/core'
import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { Col, Modal, Row } from 'react-bootstrap'
import { HiOutlinePencilAlt } from 'react-icons/hi'
import { MdClear } from 'react-icons/md'
import { Link } from 'react-router-dom'
import { API } from '../../../../backend'
import { getAllTaxes } from '../Hook/taxHooks'
import { getFirmById } from '../Hook/firmHooks'

const FirmTaxes = ({ showFirmTaxes, setShowFirmTaxes, firmId }) => {

    const [firmTaxes, setFirmTaxes] = useState([]);
    const [singleFirm, setSingleFirm] = useState([]);
    const orgId = localStorage.getItem("orgId")

    const firmById = async (id) => {
        getFirmById(id).then((response) => {
            if (response.status === 200) {
                setSingleFirm(response.data.data[0]);
            } else {
                setSingleFirm({});
            }
        }).catch(() => {
            setSingleFirm({});
        });
    }

    useEffect(() => {
        firmById(firmId);
    }, [])

    // useEffect(() => {
    //     getAllTaxes(setFirmTaxes, firmId)
    // }, [])
    // const getAllTaxes = () => {
    //     axios.get(`${API}/taxRates/gettaxRates/${firmId}`)
    //       .then((response) => {
    //         console.log("all taxes: ", response.data.data);
    //         setFirmTaxes(response.data.data[0].taxRates)
    //         // setTest(response.data);
    //         // SuccessToast("Tax added")
    //       });
    //     // console.log({customTax:customRate}, "Here")
    //   };

    useEffect(() => {
        getAllTaxes(firmId).then((response) => {
            if (response.status === 200) {
                response.data.data.length > 0 ? setFirmTaxes(response.data.data[0].taxRates) : setFirmTaxes([]);
            }
            else {
                setFirmTaxes([]);
            }
        }).catch(() => {
            setFirmTaxes([]);
        });

    }, [firmId])

    const dummyArray = [
        {
            id: 1,
            firmName: "Test firm 1",
            taxName: "GST",
            rate: 18,
        },
        {
            id: 2,
            firmName: "Test firm 2",
            taxName: "Service Tax",
            rate: 18,
        },
        {
            id: 3,
            firmName: "Test firm 3",
            taxName: "GST",
            rate: 18,
        },
        {
            id: 4,
            firmName: "Test firm 4",
            taxName: "GST",
            rate: 18,
        },
        {
            id: 5,
            firmName: "Test firm 5",
            taxName: "GST",
            rate: 18,
        },
        {
            id: 6,
            firmName: "Test firm 6",
            taxName: "GST",
            rate: 18,
        },
        {
            id: 7,
            firmName: "Test firm 7",
            taxName: "GST",
            rate: 18,
        },
    ]

    const handleEditTax = () => {
        setShowFirmTaxes(false);
    }

    return (
        <div>
            <Modal centered show={showFirmTaxes} onHide={() => setShowFirmTaxes(false)}>
                <Modal.Header className="bg-primary">
                    <Col sm={11} className="text-white">
                        <h4 className="text-white">Firm Taxes</h4>
                    </Col>
                    <Col sm={1} className="text-end text-white">
                        <MdClear className="fs-4" onClick={() => setShowFirmTaxes(false)} style={{ cursor: "pointer" }} />
                    </Col>
                </Modal.Header>
                <Modal.Body>
                    <Row className="pt-2">
                        <Col sm={12} className="text-center fs-4">Firm Name</Col>
                        {/* <Col sm={12} className="text-center fs-4">Firm Id</Col> */}
                    </Row>
                    <Row className="pb-2">
                        <Col sm={12} className="text-center fs-4 text-primary">{singleFirm.name}</Col>
                        {/* <Col sm={6} className="text-center fs-4 text-primary">12ABCD34</Col> */}
                    </Row>
                    <hr />
                    <table className="w-100 m-0 px-2">
                        <thead className="text-primary fw-bold" style={{ borderBottom: "1px solid #c8c9ca" }}>
                            {/* <th className="fw-semibold px-2 py-2 border-dark" style={{ fontSize: "0.9rem" }}>Firm Name</th> */}
                            <th className="fw-semibold px-2 py-2 text-start ps-5" style={{ fontSize: "0.9rem" }}>Tax</th>
                            <th className="fw-semibold px-2 text-start" style={{ fontSize: "0.9rem" }}>{`Rate(%)`}</th>
                            {/* <th className="fw-semibold px-2 text-center" style={{ fontSize: "0.9rem" }}>Edit</th> */}
                        </thead>
                        <tbody>
                            {
                                firmTaxes.map((data, index) => (
                                    <tr style={{ borderBottom: "1px solid rgb(227 227 227)", fontSize: "0.8rem" }} kye={index}>
                                        {/* <td className="py-3 ps-2" style={{ height: "30px", borderBottom: "1px solid rgb(227 227 227)", }}>Test Firm</td> */}
                                        <td className="py-2 text-start ps-5">{Object.keys(data)}</td>
                                        <td className="text-start ps-2" style={{ fontSize: "0.8rem" }}>{Object.values(data)}</td>
                                        {/* <td className="text-center">
                                            <Tooltip title="Edit">
                                                <Link to="#">
                                                    <HiOutlinePencilAlt className="text-success" onClick={() => handleEditTax(false)} style={{ fontSize: "1rem", cursor: "pointer", }} />
                                                </Link>
                                            </Tooltip>
                                        </td> */}
                                    </tr>
                                ))
                            }
                        </tbody>
                    </table>
                </Modal.Body>
            </Modal>
        </div>
    )
}

export default FirmTaxes
