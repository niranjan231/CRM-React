import React, { useState } from "react";
import { Link } from "react-router-dom";
import { FiEye } from "react-icons/fi";
import { HiOutlinePencilAlt } from "react-icons/hi";
import { MdDeleteOutline } from "react-icons/md";
import { Tooltip } from '@mui/material';
import "../lead.css";

const LeadTable = ({
  data,
  trKey,
  inputId,
  inputValue,
  handleView,
  handleSelectLead,
  leadSelected,
  clientName,
  clientEmail,
  clientPhone,
  clientCity,
  clientCountry,
  leadStatus,
  handleShow,
  deleted,
  width,
  breakPoint,
  getLeadByID,
}) => {
  const [selected, setSelected] = useState(false);

  const selectedLead = (e) => {
    // console.log("Lead selected")
    // setSelected(!selected);
    getLeadByID(e);
    setSelected(!selected);
    console.log("Selected lead", e);
  };

  return (
    <tr
      style={{
        borderBottom: "1px solid rgb(227 227 227)",
      }}
      key={trKey}
    >
      <td className="py-3">
        <input
          type="checkbox"
          name="lead"
          id={inputId}
          value={inputValue}
          onChange={(e) => {
            handleView(inputValue);
            handleSelectLead(e);
          }}
          style={{ cursor: "pointer" }}
          // onChange={handleSelectLead}
          // checked={leadSelected == true}
        />
        {/* <input
          type="checkbox"
          id={inputId}
          name={item.email}
          checked={leadSelected?.isChecked || false}
          checked={data.isChecked === true}
          value={inputValue}
          onChange={handleSelectLead}
          onClick={handleSelectLead}
        /> */}
      </td>
      {/* <td>{`${inputValue}`.substring(0, 10)}</td> */}
      <td style={{ paddingLeft: "1rem" }}>
        <Tooltip title="About">
          <Link to={`/dashboard/app/lead/lead-details/${inputId}`}>
            <span className="ms-0 text-dark">{`${trKey}`}</span>
          </Link>
        </Tooltip>
      </td>
      <td style={{ textAlign: "left" }}>{clientName}</td>
      <td style={{ textAlign: "center" }}>{clientEmail}</td>
      <td style={{ textAlign: "center" }}>{clientCity}</td>
      <td style={{ textAlign: "center" }}>{clientCountry}</td>
      <td
        style={{
          textAlign: "center",
          color:
            leadStatus === "Won"
              ? "green"
              : leadStatus === "Hold"
              ? "blue"
              : "red",
        }}
      >
        {leadStatus}
      </td>
      {width >= breakPoint ? null : <td>{clientPhone}</td>}
      <td style={{ width: "10%", textAlign: "right" }}>
        <div className="flex align-items-right list-user-action">
          {/* <Tooltip title="Edit" key="edit">
            <Link to={`/dashboard/app/lead/add-lead/${inputValue}`}>
              <HiOutlinePencilAlt
                className="text-success"
                style={{
                  fontSize: "0.9rem",
                  cursor: "pointer",
                }}
              />
            </Link>
          </Tooltip> */}
          <Tooltip title="View" key="view">
            <Link
              to={`/dashboard/app/lead/lead-details/${inputValue}`}
              className="mx-2"
            >
              <FiEye
                id="viewLead"
                className="text-primary"
                style={{
                  fontSize: "0.9rem",
                  cursor: "pointer",
                }}
              />
            </Link>
          </Tooltip>
          {/* {setSelected === true ? (
            deleted === false ? (
              <Tooltip title="Delete" key="delete">
                <Link to="#" onClick={() => handleShow(inputValue)}>
                  <MdDeleteOutline
                    className="text-danger"
                    style={{
                      fontSize: "1rem",
                      cursor: "pointer",
                    }}
                  />
                </Link>
              </Tooltip>
            ) : null
          ) : (
            <Tooltip title="Delete" key="delete">
              <Link to="#">
                <MdDeleteOutline
                  className="text-secondary"
                  style={{
                    fontSize: "1rem",
                    cursor: "pointer",
                  }}
                />
              </Link>
            </Tooltip>
          )} */}
        </div>
      </td>
    </tr>
  );
};

export default LeadTable;
