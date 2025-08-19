import React from 'react'

const ContactUs = () => {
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
      <div className="container-fluid my-5">
        <div className="row justify-content-center">

    {/* Contact Form */}
          <div
            className="col-lg-6 bg-white p-5 shadow rounded"
            style={{  width: '47rem'}}
          >
            <h2 className="mb-3">Contact Us</h2>
            <p className="mb-4 fw-bold text-secondary">
              If you have any queries, please feel free to contact us. We are always ready to reply.
            </p>

            <form>
              <div className="mb-4">
                <label className="form-label d-block fw-semibold">
                  What can we help you with? <span className="text-danger">*</span>
                </label>
                <div className="form-check form-check-inline">
                  <input className="form-check-input" type="radio" name="queryType" id="general" />
                  <label className="form-check-label" htmlFor="general">General query</label>
                </div>
                <div className="form-check form-check-inline">
                  <input className="form-check-input" type="radio" name="queryType" id="preSale" />
                  <label className="form-check-label" htmlFor="preSale">Pre-sale question</label>
                </div>
                <div className="form-check form-check-inline">
                  <input className="form-check-input" type="radio" name="queryType" id="support" />
                  <label className="form-check-label" htmlFor="support">After sale support</label>
                </div>
              </div>

              <div className="mb-3">
                <label htmlFor="name" className="form-label">Your name <span className="text-danger">*</span></label>
                <input type="text" className="form-control" id="name" required />
              </div>

              <div className="mb-3">
                <label htmlFor="email" className="form-label">Your email <span className="text-danger">*</span></label>
                <input type="email" className="form-control" id="email" required />
              </div>

              <div className="mb-3">
                <label htmlFor="subject" className="form-label">Subject <span className="text-danger">*</span></label>
                <input type="text" className="form-control" id="subject" required />
              </div>

              <div className="mb-4">
                <label htmlFor="message" className="form-label">Message <span className="text-danger">*</span></label>
                <textarea className="form-control" id="message" rows="4" required></textarea>
              </div>

              <div className="form-check mb-4">
                <input type="checkbox" className="form-check-input" id="subscribe" />
                <label className="form-check-label" htmlFor="subscribe">
                  Subscribe me for the newsletter.
                </label>
              </div>

              <button type="submit" className="btn btn-primary">SEND MESSAGE</button>
            </form>
          </div>

    {/* Advertisement Boxes */}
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

          <div  style={{ backgroundImage:"url('https://i0.wp.com/htmlcodex.com/wp-content/uploads/2021/11/bundle-lg.png?w=800&ssl=1')" }} className="rounded shadow img">

              <div
                className="bg-dark text-white text-center p-4 rounded shadow  "
                style={{ height: "17rem", width: "17rem", }}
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

export default ContactUs