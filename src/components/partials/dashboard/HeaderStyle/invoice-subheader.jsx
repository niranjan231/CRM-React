import React, { useState, useEffect } from "react";
import { Row, Col, Container } from "react-bootstrap";
import { bindActionCreators } from "redux";


//img
import topHeader from "../../../../assets/images/dashboard/top-header.png";
import topHeader1 from "../../../../assets/images/dashboard/top-header1.png";
import topHeader2 from "../../../../assets/images/dashboard/top-header2.png";
import topHeader3 from "../../../../assets/images/dashboard/top-header3.png";
import topHeader4 from "../../../../assets/images/dashboard/top-header4.png";
import topHeader5 from "../../../../assets/images/dashboard/top-header5.png";

// store
import {
  NavbarstyleAction,
  getDirMode,
  SchemeDirAction,
  getNavbarStyleMode,
  getSidebarActiveMode,
  SidebarActiveStyleAction,
  getDarkMode,
  ModeAction,
  SidebarColorAction,
  getSidebarColorMode,
  getSidebarTypeMode,
} from "../../../../store/setting/setting";
import { connect } from "react-redux";
import { propTypes } from "react-bootstrap/esm/Image";

const mapStateToProps = (state) => {
  return {
    darkMode: getDarkMode(state),
    schemeDirMode: getDirMode(state),
    sidebarcolorMode: getSidebarColorMode(state),
    sidebarTypeMode: getSidebarTypeMode(state),
    sidebaractivestyleMode: getSidebarActiveMode(state),
    navbarstylemode: getNavbarStyleMode(state),
  };
};
const mapDispatchToProps = (dispatch) => ({
  ...bindActionCreators(
    {
      ModeAction,
      SchemeDirAction,
      SidebarColorAction,
      SidebarActiveStyleAction,
      NavbarstyleAction,
    },
    dispatch
  ),
});

const InovoiceSubheader = (props) => {
  //   const screenWidth = window.innerWidth;
  const [screenWidth, setScreenWidth] = useState(window.innerWidth);
  const breakPoint = 1200;
  useEffect(() => {
    // navbarstylemode
    const navbarstyleMode = sessionStorage.getItem("Navbarstyle-mode");
    props.NavbarstyleAction(navbarstyleMode);
  });

  useEffect(() => {
    const handleResize = () => setScreenWidth(window.innerWidth);
    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);
  return (
    <>
      <div className="iq-navbar-header" style={{ maxHeight: "215px" }}>
        <Container
          fluid
          className=" iq-container"
          style={{
            position: "absolute",
            width: screenWidth >= 1200 ? "100vw" : "95vw",
            maxWidth: screenWidth >= 1200 ? "100vw" : "95vw",
            marginTop: screenWidth >= breakPoint ? "-1z%" : "-3%",
          }}
        >
          <Row className="me-3">
            <Col md="12">
              <div className="d-flex justify-content-between flex-wrap">
                <div>
                  <h1>Invoice Details</h1>
                </div>
              </div>
            </Col>
          </Row>
          {/* <div className="align-items-center">
            <Tooltip title="Share">
              <RWebShare
                data={{
                  text: "Share Invoice",
                  url: `${window.location.href}`,
                  title: "invoice",
                }}
              >
                <Link className="btn btn-add me-2">
                  <BsFillShareFill
                    style={{ fontSize: "1rem", cursor: "pointer" }}
                  />
                </Link>
              </RWebShare>
            </Tooltip>
            <Tooltip title="Print">
              <ReactToPrint
                trigger={() => (
                  <Link className="btn btn-add">
                    <BsPrinterFill
                      style={{ fontSize: "1rem", cursor: "pointer" }}
                    />
                  </Link>
                )}
                content={() => props.componentRef.current}
              />
            </Tooltip>
            <Tooltip title="Record Payment">
              <Link
                className="btn btn-add mx-2"
                onClick={() => props.setView(true)}
              >
                <RiEdit2Fill style={{ fontSize: "1rem", cursor: "pointer" }} />
              </Link>
            </Tooltip>
            {props.view && (
              <RecordPayment
                view={props.view}
                setView={props.setView}
                invoiceNumber={props.invoiceNumber}
                total={props.total}
                // handleEditClose={handleEditClose}
              />
            )}
          </div> */}
        </Container>
        {/* {{!-- rounded-bottom if not using animation --}} */}
        <div>
          <img
            src={topHeader}
            alt="header"
            className="theme-color-default-img"
            style={{ height: "180px", minWidth: "95vw", maxWidth: "100vw" }}
          />
          <img
            src={topHeader1}
            alt="header"
            className=" theme-color-purple-img"
            style={{ height: "180px", minWidth: "95vw", maxWidth: "100vw" }}
          />
          <img
            src={topHeader2}
            alt="header"
            className="theme-color-blue-img"
            style={{ height: "180px", minWidth: "95vw", maxWidth: "100vw" }}
          />
          <img
            src={topHeader3}
            alt="header"
            className="theme-color-green-img"
            style={{ height: "180px", minWidth: "95vw", maxWidth: "100vw" }}
          />
          <img
            src={topHeader4}
            alt="header"
            className="theme-color-yellow-img"
            style={{ height: "180px", minWidth: "95vw", maxWidth: "100vw" }}
          />
          <img
            src={topHeader5}
            alt="header"
            className="theme-color-pink-img"
            style={{ height: "180px", minWidth: "95vw", maxWidth: "100vw" }}
          />
        </div>
      </div>
    </>
  );
};

export default connect(mapStateToProps, mapDispatchToProps)(InovoiceSubheader);
