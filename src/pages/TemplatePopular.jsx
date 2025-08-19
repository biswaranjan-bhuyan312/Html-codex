import React from 'react'
import {Link,useParams} from 'react-router-dom'
import { useState, useEffect } from 'react';
import template from '../data/PopularTemplate.json'

const TemplatePopular = () => {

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
        .img{
         padding:25px 20px 20px 25px;
         margin-top: 20px;
	       filter: brightness(50%);
         height: 20rem;
         width: 20rem;
         background-size: cover;
	      }
        .catagory-ho{
          border-radius: 10rem;
          padding: 0.25rem 1rem;
          font-size : 0.65rem;
        }
        .catagory-ho:hover {
          background-color: black !important;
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
                     <Link to="#" className="text-primary fs-5"><i className="bi bi-facebook fs-1 me-3"></i></Link>
                      <Link to="#" className="text-dark fs-5"><i className="bi bi-twitter fs-1 me-3" style={{color: 'black'}}></i></Link>
                      <Link to="#" className="text-warning fs-5"><i className="bi bi-reddit fs-1 me-3"></i></Link>
                      <Link to="#" className="text-danger fs-5"><i className="bi bi-pinterest fs-1 me-3"></i></Link>
                      <Link to="#" className="text-info fs-5"><i className="bi bi-linkedin fs-1 me-3"></i></Link>
                  </div>
            </div>

            <div className="col-lg-8 bg-white shadow p-5 position-relative"style={{width:"47rem"}}>
              <div className='position-absolute d-flex flex-wrap ms-5 mt-4  top-0 start-0 gap-2'>
                {data.catagory && data.catagory.map((cat,index)=>(
                  <button key={index} className='btn btn-sm btn-primary catagory-ho'>
                    <Link to="#" className='text-decoration-none text-white'>
                      {cat}
                    </Link>
                  </button>
                ))}
              </div>
                <h1 className='fw-bold mb-4 mt-3'>{data.title}</h1>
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

export default TemplatePopular