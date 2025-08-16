import React from 'react'
import {Switch,Route} from 'react-router-dom'

// auth
import ConfirmMail from '../views/dashboard/auth/confirm-mail'
import LockScreen from '../views/dashboard/auth/lock-screen'
import Recoverpw from '../views/dashboard/auth/recoverpw'
import SignIn from '../views/dashboard/auth/sign-in'
import SignUp from '../views/dashboard/auth/sign-up'
// errors
import Error404 from '../views/dashboard/errors/error404'
import Error500 from '../views/dashboard/errors/error500'
import Maintenance from '../views/dashboard/errors/maintenance'
import AcceptInvitation from '../views/dashboard/auth/acceptInvitation'
import CubicleSplashScreen from '../components/SplashScreen'
import ResetPasswordForm from '../views/dashboard/auth/components/ResetPasswordForm'

const SimpleRouter = () => {
    return (
            <>
            <Switch>

                {/* auth */}
                 

                <Route exact path="/auth/confirm-mail" component={ConfirmMail}/>
                <Route exact path="/auth/set-password" component={ResetPasswordForm}/>
                <Route exact path="/auth/lock-screen"  component={LockScreen}/>
                <Route exact path="/auth/recoverpw"    component={Recoverpw}/>
                <Route exact path="/auth/signin"      component={ResetPasswordForm}/>
                <Route exact path="/auth/signup"      component={SignUp}/>
                
                {/* error */}
                <Route exact path="/errors/error404"   component={Error404}/>  
                <Route exact path="/errors/error500"  component={Error500}/>
                <Route exact path="/errors/maintenance" component={Maintenance}/>
            </Switch>
               
            </>
    )
}

export default SimpleRouter
