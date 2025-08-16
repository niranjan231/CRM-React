import React, { useEffect, useState } from "react";
import { bindActionCreators } from "redux";

import { Button } from "react-bootstrap";
//header
import Header from "../../components/partials/dashboard/HeaderStyle/header";
//subheader
import SubHeader from "../../components/partials/dashboard/HeaderStyle/sub-header";
//sidebar
import Sidebar from "../../components/partials/dashboard/SidebarStyle/sidebar";
//footer
// import Footer from '../../components/partials/dashboard/FooterStyle/footer'
//default
import DefaultRouter from "../../router/default-router";

import Loader from "../../components/Loader";
import SidebarSmall from "../../components/partials/dashboard/SidebarStyle/sidebar-small";

// store
import {
  NavbarstyleAction,
  getDirMode,
  getcustomizerMode,
  getcustomizerprimaryMode,
  getcustomizerinfoMode,
  SchemeDirAction,
  ColorCustomizerAction,
  getNavbarStyleMode,
  getSidebarActiveMode,
  SidebarActiveStyleAction,
  getDarkMode,
  ModeAction,
  SidebarColorAction,
  getSidebarColorMode,
  getSidebarTypeMode,
} from "../../store/setting/setting";
import { connect } from "react-redux";
import SettingsNav from "../../components/partials/dashboard/SidebarStyle/Settignsnav/settignsNav";
import Settingoffcanvas from "../../components/partials/components/settingoffcanvas";
import Footer from "../../components/partials/dashboard/FooterStyle/footer";
import Autologout from "../../views/dashboard/auth/autologout";
import { useHistory } from "react-router-dom/cjs/react-router-dom.min";
import useUserStore from "../../views/dashboard/app/store/userStore";


const mapStateToProps = (state) => {
  return {
    darkMode: getDarkMode(state),
    customizerMode: getcustomizerMode(state),
    cololrinfomode: getcustomizerinfoMode(state),
    colorprimarymode: getcustomizerprimaryMode(state),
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
      ColorCustomizerAction,
    },
    dispatch
  ),
});

const Default = (props) => {

    const {user} =useUserStore();

  useEffect(() => {
    //   darkmode
    const colorMode = sessionStorage.getItem("color-mode");
    if (colorMode === null) {
      props.ModeAction(props.darkMode);
    } else {
      props.ModeAction(colorMode);
    }

    // colocustomizermode
    const colorcustomizerMode = sessionStorage.getItem("color-customizer-mode");
    const colorcustomizerinfoMode = sessionStorage.getItem(
      "colorcustominfo-mode"
    );
    const colorcustomizerprimaryMode = sessionStorage.getItem(
      "colorcustomprimary-mode"
    );
    if (colorcustomizerMode === null) {
      props.ColorCustomizerAction(
        props.customizerMode,
        props.cololrinfomode,
        props.colorprimarymode
      );
      document.documentElement.style.setProperty(
        "--bs-info",
        props.cololrinfomode
      );
    } else {
      props.ColorCustomizerAction(
        colorcustomizerMode,
        colorcustomizerinfoMode,
        colorcustomizerprimaryMode
      );
      document.documentElement.style.setProperty(
        "--bs-info",
        colorcustomizerinfoMode
      );
    }

    // rtlmode
    const rtlMode = sessionStorage.getItem("rtl-mode");
    if (rtlMode === null) {
      props.SchemeDirAction(props.schemeDirMode);
    } else {
      props.SchemeDirAction(rtlMode);
    }
  });

  return (
   
   
    <div>
      
      {/* <Loader /> */}
      {/* <Sidebar/> */}
      <div className="this-is ">
           <Header />
          
         
          {/* <SubHeader /> */}
        </div>
       <SidebarSmall />
      
       
      <main className="main-content">
       
        <div className="py-0 w-100 conatiner-fluid" style={{}}>
            {/* <SidebarSmall /> */}
          
          <DefaultRouter />
          </div>
        
        {/* <Footer /> */}
      </main>
      <Settingoffcanvas />
      {/* <Autologout /> */}
    </div>
  );
};

export default connect(mapStateToProps, mapDispatchToProps)(Default);
