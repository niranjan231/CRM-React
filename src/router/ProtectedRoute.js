// import React from "react";
// import { Redirect, useLocation } from "react-router-dom";
// import useUserStore from "../views/dashboard/app/store/userStore";

// const ProtectedRoute = ({ children }) => {
//   const { isAuthenticated, isLoading } = useUserStore();
//   const location = useLocation();

//   if (isLoading) return <div>Loading...</div>;

//   if (!isAuthenticated) {
//     return <Redirect to={{ pathname: "/", state: { from: location } }} />;
//   }

//   return children;
// };

// export default ProtectedRoute;
// ProtectedRoute.jsx
import React from "react";
import { Route, Redirect } from "react-router-dom";
import useUserStore from "../views/dashboard/app/store/userStore";
import useFullPageLoader from "../views/dashboard/app/Hook/useFullPageLoader";

const ProtectedRoute = ({ component: Component, ...rest }) => {
  const { isAuthenticated, isLoading } = useUserStore();
  const [loader, showLoader,hideLoader]=useFullPageLoader();

  return (
    <Route
      {...rest}
      render={(props) => {
        if (isLoading) return showLoader();
        return isAuthenticated ? (
          <Component {...props} />
        ) : (
          <Redirect to="/" />
        );
      }}
       
    />
 
  );
};

export default ProtectedRoute;
