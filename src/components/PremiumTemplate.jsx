import React from 'react'
import template from '../data/PremiumTemplate.json'
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const PremiumTemplate = () => {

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
                .catagory-ho {
                   border-radius: 10rem;
                   padding: 0.25rem 1rem;
                   font-size: 0.65rem;
                }
                .catagory-ho:hover {
                    background-color: white;
                    color: rgb(13,110,253);
                    border: transparent;
                }
                .catagory-ho:hover a{
                    color: black !important;
                }
            `}</style>
            <div className="container py-5">
                <div className="d-flex justify-content-between align-items-center mb-4">
                    <h3 className="fw-bold">Premium Templates</h3>
                    <button className="btn btn-primary btn-sm ">
                        <Link to="/premium-templates" className='text-white' style={{textDecoration:"none"}}>
                            All Premium Templates
                        </Link>
                    </button>
                </div>

                <div className="row g-4">
                    {data.map((item) => (
                        <div className="col-md-4" key={item.id}>
                            <div className="card h-100 shadow-sm">
                                <div className="position-relative">
                                    <Link to={`/template-premium/${item.id}`}>
                                        <img src={item.image} className="card-img-top img-ho" alt={item.title} />
                                    </Link>
                                    <button className="btn btn-sm btn-primary position-absolute top-0 start-0 m-4  catagory-ho">
                                      <Link to="/premium-templates" className='text-white text-decoration-none'>
                                            {item.catagory}
                                      </Link>
                                    </button>
                                </div>
                                <div className="card-body">
                                    <Link to={`/template-premium/${item.id}`} className="text-decoration-none text-dark">
                                        <h6 className="card-title title-ho">{item.title}</h6>
                                    </Link>
                                    <div className="d-flex justify-content-between align-items-center mt-3">
                                        <span className="text-primary fw-bold">{item.price}</span>
                                        <button className="btn btn-sm btn-primary">Live Preview</button>
                                    </div>
                                    <p className="mt-2 text-muted small mb-0">
                                        <i className="bi bi-cart3 me-1"></i>
                                        {item.purchases} Purchases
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

export default PremiumTemplate
