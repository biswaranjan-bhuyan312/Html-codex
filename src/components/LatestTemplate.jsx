import React from 'react'
import template from '../data/LatestTemplate.json'
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const LatestTemplate = () => {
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
      `}</style>
      <div className="container py-5">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h3 className="fw-bold">Latest Templates</h3>
          <Link to='/free-template' className="btn btn-primary btn-sm ">All Latest Templates</Link>
        </div>

        <div className="row g-4">
          {data.map((item) => (
            <div className="col-md-3" key={item.id}>
              <div className="card h-100 shadow-sm">
                <div className='position-relative'>
                  <Link to={`/template-last/${item.id}`}>
                    <img src={item.image} className="card-img-top img-ho" alt={item.title} />
                  </Link>
                  <div className='position-absolute top-0 start-0 m-4 d-flex flex-wrap gap-1'>
                    {item.catagory && item.catagory.map((cat, index) => (
                      <button key={index} className="btn btn-sm btn-primary catagory-ho">
                        <Link to="/popular-templates" className="text-white text-decoration-none">
                          {cat}
                        </Link>
                      </button>
                    ))}
                  </div>
                </div>
                <div className="card-body">
                  <Link to={`/template-last/${item.id}`} className="text-decoration-none text-dark">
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

      <div className="d-flex justify-content-center my-4">
        <Link 
          className="btn btn-primary px-5 py-2" 
          style={{ 
            border: 'none',
            fontWeight: 'bold',
            fontSize: '16px',
            boxShadow: '0px 4px 10px rgba(0,0,0,0.1)',
            borderRadius: '4px'
          }}
          to="/free-template"
        >
          LOAD MORE
        </Link>
      </div>
    </>
  )
}

export default LatestTemplate