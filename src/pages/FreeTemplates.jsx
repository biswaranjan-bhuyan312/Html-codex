import React from 'react'
import template from '../data/FreeTemplate.json'
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const FreeTemplates = () => {

      const [data, setData] = useState([]);

      useEffect(() => {
      setData(template); 
      }, []);

  return (
    <>
      <style>{`
        .img-ho:hover{
	       filter: brightness(70%);
         transition: filter 0.3s;
	      }
         .title-ho:hover {
          color: rgb(13, 110, 253);
        }
        .catagory-ho{
          border-radius: 10rem;
          padding: 0.25rem 1rem;
          font-size: 0.65rem;
        }
        .catagory-ho:hover{
          background-color: white;
          border: transparent;
        }
        .catagory-ho:hover a{
          color: black !important;
        }
      `}</style>
        <div className="container py-5">
          <div className="justify-content-between align-items-center mb-4">
            <h3 className="fw-bold">Category - Template</h3>
            <p>Why spend time, effort, and money designing a website from scratch when
               you can choose a lot of premium-quality but completely free website 
               templates from our extensive template library? Whether you want a template
                for an agency, a restaurant, an e-commerce, a corporate, or a personal 
                website, our library has got you covered. All of our templates are built
                 using the latest web technologies including HTML5, CSS3, and Bootstrap 
                 framework that provide a strong foundation for any website, with unique,
                  responsive, and professional designs. You can easily build a website 
                  using our templates by adding your own content, branding, color, and 
                  style as our templates are very easy to use and customize. Don’t waste
                   time starting from scratch – download our free HTML templates and get
                    your website up and running quickly.</p>
          </div>

          <div className="row g-4">
            {data.map((item) => (
              <div className="col-md-3" key={item.id}>
                <div className="card h-100 shadow-sm">
                  <div className='position-relative'>
                    <Link to={`/template-free/${item.id}`}>
                      <img src={item.image} className="card-img-top img-ho" alt={item.title} />
                    </Link>
                    <div className='position-absolute top-0 start-0 m-4 d-flex flex-wrap gap-1'>
                      {item.catagory && item.catagory.map((cat,index)=>(
                        <button key={index} className='btn btn-sm btn-primary catagory-ho'>
                          <Link to="#" className='text-decoration-none text-white'>
                            {cat}
                          </Link>
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="card-body">
                    <Link to={`/template-free/${item.id}`} className='text-decoration-none text-dark'>
                      <h6 className="card-title title-ho">{item.title}</h6>
                    </Link>
                    <div className="d-flex justify-content-between align-items-center mt-3">
                      <span className="text-primary fw-bold">{item.price}</span>
                      <button className="btn btn-sm btn-primary">Live Preview</button>
                    </div>
                    <p className="mt-2 text-muted small mb-0">
                      <i className="bi bi-download me-1"></i>
                      {item.purchases} Downloads
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
    </>
  )
}

export default FreeTemplates