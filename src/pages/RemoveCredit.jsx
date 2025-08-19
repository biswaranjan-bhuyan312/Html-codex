import React from 'react'
import { Link } from 'react-router-dom'

const RemoveCredit = () => {
  return (
    <>
      <div className="container-fluid my-5 ">
      <div className="row justify-content-center ">

        {/* Left: Text & Table */}
        <div className="col-lg-8 bg-white shadow p-5"style={{width:"47rem"}}>
          <h2 className="mb-4 fw-bold" style={{fontSize:"3rem"}}>Author’s Credit Link Removal</h2>
          <p>
            All of the Free HTML Templates by <strong>HTML Codex</strong> are licensed under a{' '}
            <Link to="https://creativecommons.org/licenses/by/4.0/" className="text-primary">Creative Commons Attribution 4.0 International License</Link>{' '}
            which means you <strong className="fw-bold">are not allowed</strong> to remove the
            author’s credit link/attribution link/backlink (Designed by HTML Codex). Read more detail about our{' '}
            <Link to="/template-license" className="text-primary">license</Link>.
          </p>

          <p>
            If you’d like to use our Free HTML Templates without the footer author’s credit link/attribution
            link/backlink (Designed by HTML Codex), you can purchase the Credit Removal License. You{' '}
            <strong className="fw-bold">don’t have the rights</strong> to remove the author’s credit link/attribution
            link/backlink (Designed by HTML Codex) without purchasing this license.
          </p>

          <p>
            Credit Removal Licenses are covered by “Single Template” and “All Templates” licenses.
            Here is an overview of what each license allows for to make it easy to pick what you need.
          </p>

          {/* Table */}
          <table className="table table-bordered mt-4">
            <thead>
              <tr>
                <th>Terms</th>
                <th>Single Template</th>
                <th>All Templates</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Number of templates</td>
                <td>01</td>
                <td>All templates</td>
              </tr>
              <tr>
                <td>Number of end products</td>
                <td>01</td>
                <td>Unlimited</td>
              </tr>
              <tr>
                <td>Use for your personal or clients</td>
                <td>✅</td>
                <td>✅</td>
              </tr>
              <tr>
                <td>Remove author’s credit link/backlink</td>
                <td>✅</td>
                <td>✅</td>
              </tr>
              <tr>
                <td>Sell, resale, rent, lease, license, or sub-license</td>
                <td className="text-danger">❌</td>
                <td className="text-danger">❌</td>
              </tr>
            </tbody>
          </table>

          <h4 className='mt-4'>Single Template License</h4>
          <p className='mt-4'>The Single Template License grants you an ongoing, 
            non-exclusive, worldwide license to make use of our 
            any single free template without the footer author’s
             credit link/attribution link/backlink.</p>
            <h4 className='mt-4'>All Templates License</h4>
            <p className='mt-4'>The All Templates License grants
               you an ongoing, non-exclusive, worldwide license to
                make use of our all free templates (all current templates 
                + all templates releases for life) without the footer
                 author’s credit link/attribution link/backlink.</p>
            <h4 className='mt-4'>FREE Ajax Contact Form – SAVE $13</h4>
            <p className='mt-4'>
              <Link to="#"> Ajax and PHP contact form </Link>
              is used to send contact information to the back end without
               page refresh. Get a FREE full functional Ajax and PHP contact
                form with your purchase and SAVE $13.</p>
            <h4 className='mt-4'>6 Months Premium Support</h4>
            <p className='mt-4'>Need any support or have any query? No worries!
               We take seriously every issue that is reported to us, and we try
                our best to solve each one as quickly as possible. Please feel free to contact us.</p>
            <p className='mt-4'>Note: Premium support includes only bugs fixing and installation issues.
               Template customization or adding sections is not included in the premium support.</p>
            <p className='mt-4'>If you have any query, please feel free to {' '} <Link to="/contact-us">contact us</Link>.</p>
        </div>

        {/* Right: Sticky Purchase Card */}
        <div className="col-lg-3 offset-lg-1 mt-4 mt-lg-0" style={{width:"20rem"}}>
          <div
            className="bg-white shadow p-4"
            style={{ position: 'sticky', top: '80px', fontSize: '1.1rem' }}
          >
            <h5 className="fw-bold mb-3">Author’s Credit Link<br />Removal Licenses</h5>

            <ul className="list-unstyled mb-4">
              <li>✅ Future updates</li>
              <li>✅ Remove author's credit</li>
              <li>✅ FREE Ajax & PHP contact form</li>
              <li>✅ 6 months premium support</li>
            </ul>

            <div className="form-check mb-3">
              <input className="form-check-input" type="radio" name="licenseType" id="single" defaultChecked />
              <label className="form-check-label" htmlFor="single">
                Single Template <span className="text-muted float-end">$19.00</span>
              </label>
            </div>

            <div className="form-check mb-4">
              <input className="form-check-input" type="radio" name="licenseType" id="all" />
              <label className="form-check-label" htmlFor="all">
                All Templates <span className="text-muted float-end">$99.00</span>
              </label>
            </div>

            <button className="btn btn-primary w-100 fw-bold">PURCHASE NOW</button>

            <div className="mt-3">
              <Link to="/template-license" className="text-primary text-decoration-underline small">View License Detail</Link>
            </div>
          </div>
        </div>

      </div>
    </div>
    </>
  )
}

export default RemoveCredit