import React from 'react';

const HeroSection = () => {
  return (
    <>
      <div className="bg-primary text-white py-5">
        <div className="container text-center">
          <h2 className="fw-bold mb-4">169+ Free HTML Website Templates</h2>

          <div className="d-flex justify-content-center">
            <div className="input-group w-50">
              <input
                type="text"
                className="form-control rounded"
                placeholder="e.g. business template"
              />
              <button className="btn btn-primary bg-white text-primary rounded">
                <i className="bi bi-search me-1"></i> Search
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="container py-5">
        <div className="row text-center g-4">
          <div className="col-md-4">
            <div className="p-4 shadow rounded bg-white h-100">
              <i className="bi bi-gear-fill display-4 text-primary mb-3"></i>
              <h5 className="fw-bold">Highly Customizable</h5>
              <p className="text-muted">
                Our HTML website templates are highly customizable and very easy to use.
                You can easily customize and edit as your need.
              </p>
            </div>
          </div>
          <div className="col-md-4">
            <div className="p-4 shadow rounded bg-white h-100">
              <i className="bi bi-code-slash display-4 text-primary mb-3"></i>
              <h5 className="fw-bold">Developer Friendly Code</h5>
              <p className="text-muted">
                Our free & premium HTML templates have the best coding standards and come with
                clean and developer-friendly code.
              </p>
            </div>
          </div>
          <div className="col-md-4">
            <div className="p-4 shadow rounded bg-white h-100">
              <i className="bi bi-file-earmark-text-fill display-4 text-primary mb-3"></i>
              <h5 className="fw-bold">Well Documented</h5>
              <p className="text-muted">
                Our premium website templates come with detailed documentation that will get you
                started in no time and no hassle.
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default HeroSection;
