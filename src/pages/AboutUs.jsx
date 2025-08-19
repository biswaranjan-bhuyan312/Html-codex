import React from 'react'
import { Link } from 'react-router-dom'

const AboutUs = () => {
  return (
    <>
      <style>{`
        .img{
         padding:25px 20px 20px 25px;
         margin-top: 20px;
	       filter: brightness(50%);
         height: 20rem;
         width: 20rem;
         background-size: cover;
	      }
      `}</style>
        <div className="container my-5 " style={{ width:"85rem"}}>
            <div className="row justify-content-center ">
                <div className='col-lg-8 bg-white shadow p-5'style={{width:"47rem"}}>
                  <h1>About Us</h1>
                  <h3 className='mt-4'>Welcome to HTML Codex</h3>
                  <p className='mt-4'>HTML Codex is one of the top creators and publishers
                     of HTML templates, HTML landing page templates, HTML 
                     email templates, and HTML snippets in the world. Our 
                     every item is FREE and always will be for you. You don’t
                      need to have any registered account on HTML Codex to download any items.</p>
                  <p className='mt-4'>It doesn’t matter whether you’re a private person,
                     a freelancer or a company, you are always allowed to download
                      and use our Free HTML items for both your personal and commercial
                       website. Using our free HTML items can save your valuable production
                        time and money as they are pre-built and only require minor 
                        modifications to get up and running.</p>
                  <p className='mt-4'>Our every item is made from the ground
                     up and 100% unique. You never find a direct file of
                      our item around the online without HTML Codex. If 
                      any item is found which is blatantly copied from our
                       website, please inform us.</p>
                  <p className='mt-4'>We do not offer any guarantee or warranty
                     for our Items as they are 100% free. If you use our free HTML 
                     Items you are solely responsible for doing so.</p>
                  <h5 className='mt-5'>You must be agreed</h5>
                  <p className='mt-4'>You have to give the credit to the authors
                     for the creative works. You are NOT permitted to remove the
                      footer credit link/back link. You are also NOT permitted to
                       upload or re-distribute our HTML item file for any reason
                        on your template websites or template collection websites
                         or any other third party websites. You can put a screenshot
                          or a link to our HTML item on your blog posts or any other
                           websites. Read the <Link to="/template-license">license</Link>.</p>
                  <p className='mt-4'>Read our <Link to="/privacy-policy">Privacy Policy</Link> and <Link to="/terms-and-condition">Terms & Conditions</Link>.</p>
                  <p className='mt-4'>Please support HTML Codex by mentioning and sharing 
                    it with your friends. If you have any query please <Link to="/contact-us">contact us</Link>.</p>
                  <p className='mt-4'>Thank you for visiting our website. Have a great day!</p>
                </div>
              

                <div className="col-lg-3 offset-lg-1 mt-4 d-flex flex-column gap-4 ">
                    <div style={{position: 'sticky', top: '80px'}}>
                        <div
                        className="text-white text-center p-4 rounded shadow"
                        style={{height: "20rem",width: "20rem",backgroundColor: '#001f3f'}}
                        >
                          <h6 className="fw-bold">Working Contact Form with Ajax & PHP</h6>
                          <p className='mt-5'>Get a functional and working contact form with Ajax & PHP in a few minutes.
                           Just copy and paste the files, add a little code and you’re done.</p>
                          <button className="btn btn-primary btn-lg fw-semibold mt-4">Download Now</button>
                        </div>

                        <div style={{ backgroundImage:"url('https://i0.wp.com/htmlcodex.com/wp-content/uploads/2021/11/bundle-lg.png?w=800&ssl=1')" }} className="rounded shadow img">

                          <div
                            className="bg-dark text-white text-center p-4 rounded shadow "
                            style={{ height: "17rem", width: "17rem" }}
                          >
                              <h6 className="fw-bold mt-5">Bundle Offer</h6>
                              <p>60% OFF</p>
                              <small>One Bundle, 4 HTML Templates</small><br />
                              <button className="btn btn-light btn-sm mt-2 fw-semibold">Download Now</button>
                            </div>
                          </div>
                        </div>
                    </div>


            </div>
        </div>
    </>
  )
}

export default AboutUs