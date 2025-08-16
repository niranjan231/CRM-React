import React from "react";

import { Col, Row, Modal, Form } from "react-bootstrap";

import { Link } from "react-router-dom";
import Pagination from "../../pagination/pagination";

import { IoRadioButtonOn } from "react-icons/io5";
import { FiEye } from "react-icons/fi";
import { MdDeleteOutline } from "react-icons/md";
import { Tooltip } from '@mui/material';
import  { useState, useEffect } from "react";
import { getFirmById,getAllFirmsList } from "../../Hook/firmHooks";
import { getAllTaxes } from "../../Hook/taxHooks";










const FirmListTable = () => {
   const [details, setDetails] = useState([]);
    const [showPerPage, setShowPerPage] = useState(10);
     const [pagination, setPagination] = useState({
       start: 0,
       end: showPerPage,
     });
   
   const [allRecentActivities, setAllRecetActivities] = useState([]);
     const [singleFirm, setSingleFirm] = useState([]);
     const [firmDetails, setFirmDetails] = useState({});
     const [screenWidth, setScreenWidth] = useState(window.innerWidth);
     const [firmAdd, setFirmAdd] = useState({});
     const [firmTaxes, setFirmTaxes] = useState([]);
     const [showCreateProducts, setShowCreateProducts] = useState(false);
     const [showAbout, setShowAbout] = useState(false);
     const [firmid, setFirmId] = useState('');
     const [showDelete, setShowDelete] = useState(false);
     const [showCreateOptions, setShowCreateOptions] = useState(false);
     const orgName= localStorage.getItem("orgName");
     const breakPoint = 970;
      const handleRadio = (e) => {
    getData(e);
  };
   const getData = async (id) => {
      getFirmById(id).then((response) => {
        if (response.status === 200) {
          setSingleFirm(response.data.data[0]);
          setFirmAdd(response.data.data[0].add);
          setFirmDetails({
            name: (response.data.data[0].registeredFirmName === undefined || response.data.data[0].registeredFirmName === '') ? response.data.data[0].name : response.data.data[0].registeredFirmName,
            phone: response.data.data[0].phone,
            taxId: response.data.data[0].gst_no,
            email: response.data.data[0].email,
            address: response.data.data[0].add,
            logo: response.data.data[0].logo,
            firmID: response.data.data[0]._id
          });
        } else {
          setSingleFirm({});
          setFirmAdd({});
          setFirmDetails({});
        }
      }).catch(() => {
        setSingleFirm({});
        setFirmAdd({});
        setFirmDetails({});
      });
  
      getFirmTaxes();
    };
  
    const handleDeleteClient = (e) => {
      setFirmId(e);
      setShowDelete(true);
    };
     const getFirmTaxes = (id) => {
        getAllTaxes(id).then((response) => {
          if (response.status === 200) {
            response.data.data.length > 0 ? setFirmTaxes(response.data.data[0].taxRates) : setFirmTaxes([]);
          }
          else {
            setFirmTaxes([]);
          }
        }).catch(() => {
          setFirmTaxes([]);
        });
      };
       const getDetails = async () => {
      
          getAllFirmsList().then((response) => {
            if (response.status === 200) {
              setDetails(response.data.data);
              getData(response.data.data[0]._id);
            } else {
              setDetails([]);
            }
          }).catch(() => {
            setDetails([]);
          })
        };
      
        useEffect(() => {
          getDetails();
        }, [])
      ;
       const onPaginationChange = (start, end) => {
    setPagination({ start: start, end: end });
  };
  return (
    <div>
    
    </div>
  )
}

export default FirmListTable
