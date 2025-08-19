import React from 'react'
import { Link } from 'react-router-dom'

const Footer = () => {
  return (
    <>
      <div className="container-fluid bg-dark text-light py-5">
        <div className="container">
          <div className="row">

            <div className="col-md-3 mb-4">
              <h5 className='mb-3'>Who we are</h5>
              <p>
                HTML Codex is one of the top designers and publishers
                of FREE HTML Website Templates. Please support HTML
                Codex by mentioning and sharing it with your friends
                <Link to="/about-us" className="text-white"> Read More</Link>
              </p>
              <div className="d-flex">
                <Link to="#"><i className="bi bi-twitter fs-1 me-3" style={{color: 'white'}}></i></Link>
                <Link to="#"><i className="bi bi-facebook fs-1 me-3"></i></Link>
                <Link to="#"><i className="bi bi-pinterest fs-1" style={{ color: 'brown' }}></i></Link>
              </div>
            </div>

            <div className="col-md-3 mb-4">
              <h5 className='mb-3'>Learn about us</h5>
              <ul className="list-unstyled">
                <li><Link to="/about-us" className="text-light text-decoration-none">About Us</Link></li>
                <hr className="bg-secondary"/>
                <li><Link to="/contact-us" className="text-light text-decoration-none">Contact Us</Link></li>
                <hr className="bg-secondary"/>
                <li><Link to="/privacy-policy" className="text-light text-decoration-none">Privacy Policy</Link></li>
                <hr className="bg-secondary"/>
                <li><Link to="/terms-and-condition" className="text-light text-decoration-none">Terms & Conditions</Link></li>
              </ul>
            </div>

            <div className="col-md-3 mb-4">
              <h5 className='mb-3'>Our creative works</h5>
              <ul className="list-unstyled">
                <li><Link to="/free-template" className="text-light text-decoration-none">HTML Templates</Link></li>
                <hr className="bg-secondary"/>
                <li><Link to="#" className="text-light text-decoration-none">HTML Landing Pages</Link></li>
                <hr className="bg-secondary"/>
                <li><Link to="#" className="text-light text-decoration-none">HTML Email Templates</Link></li>
                <hr className="bg-secondary"/>
                <li><Link to="#" className="text-light text-decoration-none">HTML Snippets</Link></li>
              </ul>
            </div>

            <div className="col-md-3 mb-4">
              <h5 className='mb-3'>Stay updated</h5>
              <p>
                If you want to get information about new template
                published please input your email below. Don't worry,
                your email address will be protected to us.
              </p>
              <div className="d-flex">
                <input type="email" className="form-control me-2" placeholder="Your email address" />
                <button className="btn btn-primary">Submit</button>
              </div>
            </div>

          </div>
          <div className="text-center mt-4">
            <small>Copyright © 2025 HTML Codex. All rights reserved.</small>
          </div>
        </div>
      </div>
    </>
  )
}

export default Footer
