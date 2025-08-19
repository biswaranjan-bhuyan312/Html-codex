import React from 'react'
import {Link,useParams} from 'react-router-dom'
import { useState, useEffect } from 'react';
import template from '../data/PremiumTemplate.json'


const TemplatePremium = () => {

        const {id} = useParams();
        const [data, setData] = useState(null);

        useEffect(() => {
        const selected = template.find((tpl) => tpl.id === parseInt(id));
        setData(selected);
        }, [id]);

        if (!data) return <p>Loading...</p>;

  return (
    <>
                <style>{`
                .catagory-ho {
                   border-radius: 10rem;
                   padding: 0.25rem 1rem;
                   font-size: 0.65rem;
                }
                .catagory-ho:hover {
                    background-color: black;
                    border: transparent;
                }
            `}</style>
      <div className='container-fluid my-5'>
        <div className='row justify-content-center'>

            <div className='col-lg-1 d-none d-lg-block '>
              <div
                className='d-flex flex-column align-items-center  bg-white shadow'
                style={{ position: 'sticky', top: '80px' }}
              >
                  <Link to="#" className="text-primary fs-5"><i className="bi bi-facebook fs-2 me-3"></i></Link>
                  <Link to="#" className="text-dark fs-5"><i className="bi bi-twitter fs-2 me-3" style={{color: 'black'}}></i></Link>
                  <Link to="#" className="text-warning fs-5"><i className="bi bi-reddit fs-2 me-3"></i></Link>
                  <Link to="#" className="text-danger fs-5"><i className="bi bi-pinterest fs-2 me-3"></i></Link>
                  <Link to="#" className="text-info fs-5"><i className="bi bi-linkedin fs-2 me-3"></i></Link>
                </div>
              </div>

              <div className="col-lg-8 bg-white shadow position-relative p-5"style={{width:"47rem"}}>
                <button className="btn btn-sm btn-primary position-absolute top-0 start-0 ms-5 mt-4  catagory-ho">
                  <Link to="/premium-templates" className='text-white text-decoration-none'>
                    {data.catagory}
                  </Link>
                </button>
                <h1 className='fw-bold mb-4 mt-2'>{data.title}</h1>
                <img src={data.image} className='img-fluid mb-4' alt={data.title} />
                <h4 className='mb-4'>Build a Professional website</h4>
                <p className='mb-4'>{data.title} is a professional and
                   responsive web design agency website template specially
                    designed for all creative agencies, design agencies,
                     startup companies, SEO agencies, graphics design firms,
                      web design & development agencies, online marketing 
                      agencies, SEO services providers, content marketing 
                      agencies, and who want to showcase their creative 
                      works in a truly unique and contemporary manner.</p>
                <h4 className='mb-4'>Powerful technology and responsive layout</h4>
                <p className='mb-4'>{data.title} has been designed with valid and clean
                   HTML, CSS3, SASS, latest jQuery, and Bootstrap v5 framework.
                    The template has a unique layout and a lot of awesome features.
                     It’s fully responsive, mobile-friendly, and tested carefully to
                      make sure it adapts itself to any device on which your users are
                       viewing it, whether be it a desktop, laptop, mobile, or tablet.</p>
                <h4 className='mb-4'>15+ pre-built demo pages</h4>
                <p className='mb-4'>{data.title} includes 15+ pre-defined HTML5 demo pages.
                   These pages are 100% developer-friendly, fully customizable, and very easy to use.</p>
                <ul className='mb-4'>
                  <li>Home page</li>
                  <li>About page</li>
                  <li>Service page</li>
                  <li>Service detail page</li>
                  <li>Project page</li>
                  <li>Project detail page</li>
                  <li>Blog page</li>
                  <li>Blog detail page</li>
                  <li>Pricing page</li>
                  <li>Feature page</li>
                  <li>Team page</li>
                  <li>Testimonial page</li>
                  <li>404 error page</li>
                  <li>Contact page</li>
                  <li>Element page</li>
                </ul>
                <h4 className='mb-4'>Strong & powerful features</h4>
                <p className='mb-4'>{data.title} has a clean, minimal,
                   and unique layout, Ajax contact form, sticky navbar,
                    powerful slider, a large collection of different UI
                     elements, and many more.</p>
                <ul className='mb-4'>
                  <li>HTML5 & CSS3</li>
                  <li>Bootstrap v5</li>
                  <li>Google web font</li>
                  <li>FontAwesome icon</li>
                  <li>Bootstrap icon</li>
                  <li>SCSS included</li>
                  <li>CSS3 Animation</li>
                  <li>Responsive layout</li>
                  <li>Sticky navbar</li>
                  <li>Powerful slider</li>
                  <li>Number counter</li>
                  <li>Accordion</li>
                  <li>Progress bar</li>
                  <li>Tabs and Pills</li>
                  <li>Google map</li>
                  <li>Ajax contact form</li>
                  <li>Well Documentation</li>
                  <li>Easy to customize</li>
                </ul>
                <h4 className='mb-4'>6 months of premium support</h4>
                <p className='mb-4'>Need any support or have any query? 
                  No worries! Our every premium template comes with 6 
                  months of premium support. We take seriously every issue
                   that is reported to us, and we try our best to solve each
                    one as quickly as possible. Please feel free to contact us.</p>
                <p className='mb-4'><strong>Note:</strong> Premium support includes only bug fixing and
                   installation issues. Template customization or adding sections is not
                    included in the premium support.</p>
              </div>


          <div className='col-lg-3 offset-lg-1 mt-4 mt-lg-0' style={{width:"20rem"}}>
            <div className='bg-white shadow p-4' style={{ position: 'sticky', top: '80px', fontSize: '1.1rem' }}>
              <h4 className='mb-4'>License Options</h4>
              <p className='mb-4' style={{fontSize:'0.85rem'}}>✅Future updates <br/> ✅Well documentation <br/>✅6 months premium support</p>
              <div className='mb-2 d-flex flex-column' style={{ gap: '0.1rem', fontSize: '1rem' }} >
                <div className="form-check mb-2">
                  <input className="form-check-input" type="radio" name="licenseType" id="single" defaultChecked />
                  <label className="form-check-label" htmlFor="single">
                    Single License <span className="text-muted float-end">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;$24.00</span>
                  </label>
                </div>
                <div className="form-check mb-2">
                  <input className="form-check-input" type="radio" name="licenseType" id="all" />
                  <label className="form-check-label" htmlFor="all">            
                      Multiple License <span className="text-muted float-end">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;$69.00</span>
                  </label>
                </div>
              </div>
              <button className="btn btn-primary w-100 fw-bold mb-2">PURCHASE NOW</button>
              <button className="btn btn-primary w-100 fw-bold mb-4">LIVE DEMO</button>
                <table className="table table-bordered" style={{fontSize:'0.85rem'}}>
                  <thead>
                    <tr>
                      <td>Released</td>
                      <td>16 May, 22</td>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>Updated</td>
                      <td>16 May, 22</td>
                    </tr>
                    <tr>
                      <td>Version</td>
                      <td>1.0.0</td>
                    </tr>
                    <tr>
                      <td>Bootstrap</td>
                      <td>v5</td>
                    </tr>
                    <tr>
                      <td>License</td>
                      <td><Link to="/template-license">View License</Link></td>
                    </tr>
                    <tr>
                      <td>Author</td>
                      <td><Link to="/">HTML Codex</Link></td>
                    </tr>
                  </tbody>
                </table>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default TemplatePremium