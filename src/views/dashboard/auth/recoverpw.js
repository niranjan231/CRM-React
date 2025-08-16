// import React, { useState } from 'react'
// import { Row, Col, Image, Form, Button } from 'react-bootstrap'
// import { Link, useHistory } from 'react-router-dom'
// import axios from 'axios'
// import Card from '../../../components/Card'
// import { API } from "../../../backend";
// import { DotLottieReact } from '@lottiefiles/dotlottie-react';
// // img
// import auth2 from '../../../assets/images/auth/02.png'

// const Recoverpw = () => {
//   const history = useHistory()
//   const [email, setEmail] = useState('')
//   const [loading, setLoading] = useState(false)
//   const [error, setError] = useState('')
//   const [success, setSuccess] = useState('')

//   const handleResetPassword = async () => {
//     setLoading(true)
//     setError('')
//     setSuccess('')

//     try {
      
//       const response = await axios.post(`${API}/auth/forgot`, { email })
      
//       if (response.status === 200) {
//         setSuccess('Password reset instructions have been sent to your email.')
//         // Optionally redirect after a delay
//         setTimeout(() => history.push('/'), 3000)
//       }
//     } catch (err) {
//       setError(
//         err.response?.data?.message || 'Failed to send reset instructions. Please try again.'
//       )
//     } finally {
//       setLoading(false)
//     }
//   }

//   return (
//     <>
//       <section className="login-content">
//         <Row className="m-0 align-items-center bg-white vh-100">
//           <Col md="6" className="d-md-block d-none  p-0 mt-n1 vh-100 overflow-hidden">
//             {/* <Image src={auth2} className="img-fluid gradient-main animated-scaleX" alt="images" /> */}
//            {/* <video
//   src="/Login.webm"
//   autoPlay
//   loop
//   muted
//   playsInline
//   style={{ width: "100%", height: "100%", objectFit: "cover" }}
// /> */}
//  <DotLottieReact
//       src="https://lottie.host/18ebe672-c02d-4cc8-8c7c-d313371bf0ac/iV3oknqcnq.lottie"
//       loop
//       autoplay
//     />

//           </Col>
//           <Col md="6" className="p-0">
//             <Card className="card-transparent auth-card shadow-none d-flex justify-content-center mb-0">
//               <Card.Body>
//                 <Link to="/dashboard" className="navbar-brand d-flex align-items-center mb-3">
              
//                   <h4 className="logo-title ms-3">Cubicle</h4>
//                 </Link>
//                 <h2 className="mb-2">Reset Password</h2>
//                 <p>
//                   Enter your email address and we'll send you an email with instructions to reset your
//                   password.
//                 </p>
//                 <Form
//                   onSubmit={e => {
//                     e.preventDefault()
//                     handleResetPassword()
//                   }}
//                 >
//                   <Row>
//                     <Col lg="12" className="col-lg-12">
//                       <Form.Group className="floating-label">
//                         <Form.Label htmlFor="email" className="form-label">
//                           Email
//                         </Form.Label>
//                         <Form.Control
//                           type="email"
//                           id="email"
//                           aria-describedby="email"
//                           placeholder=" "
//                           value={email}
//                           onChange={e => setEmail(e.target.value)}
//                           required
//                         />
//                       </Form.Group>
//                     </Col>
//                   </Row>
//                   {error && <p className="text-danger mt-2">{error}</p>}
//                   {success && <p className="text-success mt-2">{success}</p>}
//                   <Button
//                     className="mt-3"
//                     type="submit"
//                     variant="primary"
//                     disabled={loading}
//                   >
//                     {loading ? 'Sending...' : 'Reset'}
//                   </Button>
//                 </Form>
//               </Card.Body>
//             </Card>
//             <div className="sign-bg sign-bg-right">
//               {/* <svg
//                 width="280"
//                 height="230"
//                 viewBox="0 0 431 398"
//                 fill="none"
//                 xmlns="http://www.w3.org/2000/svg"
//               >
//                 <g opacity="0.05">
//                   <rect
//                     x="-157.085"
//                     y="193.773"
//                     width="543"
//                     height="77.5714"
//                     rx="38.7857"
//                     transform="rotate(-45 -157.085 193.773)"
//                     fill="#3B8AFF"
//                   />
//                   <rect
//                     x="7.46875"
//                     y="358.327"
//                     width="543"
//                     height="77.5714"
//                     rx="38.7857"
//                     transform="rotate(-45 7.46875 358.327)"
//                     fill="#3B8AFF"
//                   />
//                   <rect
//                     x="61.9355"
//                     y="138.545"
//                     width="310.286"
//                     height="77.5714"
//                     rx="38.7857"
//                     transform="rotate(45 61.9355 138.545)"
//                     fill="#3B8AFF"
//                   />
//                   <rect
//                     x="62.3154"
//                     y="-190.173"
//                     width="543"
//                     height="77.5714"
//                     rx="38.7857"
//                     transform="rotate(45 62.3154 -190.173)"
//                     fill="#3B8AFF"
//                   />
//                 </g>
//               </svg> */}
//             </div>
//           </Col>
//         </Row>
//       </section>
//     </>
//   )
// }

// export default Recoverpw
import React, { useState } from 'react'
import { Row, Col, Image, Form, Button } from 'react-bootstrap'
import { Link, useHistory } from 'react-router-dom'
import axios from 'axios'
import Card from '../../../components/Card'
import { API } from "../../../backend";
import { DotLottieReact } from '@lottiefiles/dotlottie-react';
// img
import auth2 from '../../../assets/images/auth/02.png'

const Recoverpw = () => {
  const history = useHistory()
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [animationLoaded, setAnimationLoaded] = useState(false);


  const handleResetPassword = async () => {
    setLoading(true)
    setError('')
    setSuccess('')

    try {
      
      const response = await axios.post(`${API}/auth/forgot`, { email })
      
      if (response.status === 200) {
        setSuccess('Password reset instructions have been sent to your email.')
        // Optionally redirect after a delay
        setTimeout(() => history.push('/'), 3000)
      }
    } catch (err) {
      setError(
        err.response?.data?.message || 'Failed to send reset instructions. Please try again.'
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <section className="login-content">
        <Row className="m-0 align-items-center bg-white vh-100">
          <Col md="6" className="d-md-block d-none p-4 mt-n1 vh-100 overflow-hidden">
            {/* <Image src={auth2} className="img-fluid gradient-main animated-scaleX" alt="images" /> */}
           {/* <video
  src="/Login.webm"
  autoPlay
  loop
  muted
  playsInline
  style={{ width: "100%", height: "100%", objectFit: "cover" }}
/> */}
            <div className="p-5" style={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
             <DotLottieReact
  src="https://lottie.host/18ebe672-c02d-4cc8-8c7c-d313371bf0ac/iV3oknqcnq.lottie"
  loop
  autoplay
  onLoad={() => setAnimationLoaded(true)}
  style={{ maxWidth: '85%', maxHeight: '85%' }}
/>

            </div>
          </Col>
          <Col md="6" className="p-0">
            <Card className="card-transparent auth-card shadow-none d-flex justify-content-center mb-0">
              <Card.Body className="px-4 py-5">
                <Link to="/dashboard" className="navbar-brand d-flex align-items-center mb-4">
                  <h2 className="logo-title ms-3">Cubicle</h2>
                </Link>
                <h4 className="mb-3 fw-bold">Reset Your Password</h4>
                <p className="mb-4 text-muted" style={{ lineHeight: '1.6' }}>
                  Forgot your password? No worries! Enter your email address below and we'll send you 
                  a secure link to reset your password. Make sure to check your spam folder if you 
                  don't see the email in your inbox within a few minutes.
                </p>
                <Form
                  onSubmit={e => {
                    e.preventDefault()
                    handleResetPassword()
                  }}
                >
                  <Row>
                    <Col lg="12" className="col-lg-12">
                      <Form.Group className="floating-label mb-3">
                        <Form.Label htmlFor="email" className="form-label">
                          Email Address
                        </Form.Label>
                        <Form.Control
                          type="email"
                          id="email"
                          aria-describedby="email"
                          placeholder="Enter your email address"
                          value={email}
                          onChange={e => setEmail(e.target.value)}
                          required
                          className="py-3"
                        />
                      </Form.Group>
                    </Col>
                  </Row>
                  {error && <p className="text-danger mt-2 mb-3">{error}</p>}
                  {success && <p className="text-success mt-2 mb-3">{success}</p>}
                  <Button
                    className="mt-3 py-3 px-4 w-100"
                    type="submit"
                    variant="primary"
                    disabled={loading}
                    size="lg"
                  >
                    {loading ? 'Sending Instructions...' : 'Send Reset Instructions'}
                  </Button>
                  <div className="text-center mt-4">
                    <p className="text-muted">
                      Remember your password? 
                      <Link to="/" className="text-primary ms-2 text-decoration-none fw-semibold">
                        Back to Login
                      </Link>
                    </p>
                  </div>
                  <div className="mt-4 p-3 bg-light rounded">
                    <small className="text-muted">
                      <strong>Security Note:</strong> For your security, password reset links expire after 
                      15 minutes. If you don't receive an email, please check your spam folder or contact 
                      our support team for assistance.
                    </small>
                  </div>
                </Form>
              </Card.Body>
            </Card>
            <div className="sign-bg sign-bg-right">
              {/* SVG content remains same */}
            </div>
          </Col>
        </Row>
      </section>
    </>
  )
}

export default Recoverpw