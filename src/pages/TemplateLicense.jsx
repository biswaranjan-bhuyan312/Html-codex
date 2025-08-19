import React from 'react'
import { Link } from 'react-router-dom'

const TemplateLicense = () => {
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
        <div className="container-fluid my-5 " style={{ width:"85rem"}}>
            <div className="row justify-content-center ">

              <div className='col-lg-8 bg-white shadow p-5' style={{ width:"47rem"}}>
                <h1>Template License</h1>
                <p className='mt-4'>When you download a free template or purchase
                  a premium template from HTML Codex, you are
                  actually being granted a license to use that
                  template under certain conditions. All the
                  templates in HTML Codex can be used for 
                  personal & commercial purposes. To understand
                  our licenses, please read the following details.</p>
                <h2 className='mt-4'>Free Template License</h2>
                <p className='mt-4'><Link to="https://creativecommons.org/licenses/by/4.0/">Creative Commons License</Link><br/>
                  All free HTML templates by<Link to="/"> HTML Codex </Link>are licensed
                  under a <Link to="https://creativecommons.org/licenses/by/4.0/">Creative Commons Attribution 4.0 International
                  License</Link> which means you are <strong>not allowed </strong>to remove the author’s
                  credit link/attribution link/backlink. When you download or
                  use our free HTML templates, it will attribute the following conditions.</p>
                <h4 className='mt-4'>You are allowed</h4>
                <ol>
                  <li>You are allowed to use for personal and commercial purposes.</li>
                  <li>You are allowed to modify/customize however you like.</li>
                  <li>You are allowed to convert/port for use for any CMS.</li>
                  <li>You are allowed to share/distribute under the HTML Codex brand name.</li>
                  <li>You are allowed to put a screenshot or a link on your blog posts or any other websites.</li>
                </ol>
                <h4 className='mt-4'>You are not allowed</h4>
                <ol>
                  <li>You are not allowed to remove the author’s credit link/backlink<strong> without purchasing Credit Removal License</strong>.</li>
                  <li>You are not allowed to sell, resale, rent, lease, license, or sub-license.</li>
                  <li>You are not allowed to upload on your template websites or template collection websites or any other third party websites without our permission.</li>
                </ol>
                <p className='mt-4'><strong>Note:</strong> If any template contains premium stock 
                  photos which are only for demo purposes and not distributed with
                   the template. You need to purchase them separately from the 
                   corresponding stock photo website. You are responsible for 
                   adhering to the original license of them if necessary.</p>
                <p className='mt-4 fw-bold'>Want to remove the author’s credit link/backlink?<Link to="/remove-credit"> Purchase Credit Removal License</Link></p>
                <h1 className='mt-5'>Premium Template License</h1>
                <p classname='mt-4'>When you purchase a premium item from us, you’re actually purchasing a license to use that item.
                   The licenses authenticate purchasers to use our items under certain conditions. All of our premium items are covered
                    by “Single” and “Multiple” licenses. Here is an overview of what each license allows for to make it easy to pick what you need.</p>
                <table className="table table-bordered mt-4">
                    <thead >
                      <tr>
                        <th>Terms</th>
                        <th>Single License</th>
                        <th>Multiple License</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>Number of end products</td>
                        <td>01</td>
                        <td>Unlimited</td>
                      </tr>
                      <tr>
                        <td>Use for personal or a client</td>
                        <td>✅</td>
                        <td>✅</td>
                      </tr>
                      <tr>
                        <td>Use in a free end product</td>
                        <td>✅</td>
                        <td>✅</td>
                      </tr>
                      <tr>
                        <td>Use in an end product that’s sold</td>
                        <td className="text-danger">❌</td>
                        <td className="text-danger">❌</td>
                      </tr>
                      <tr>
                        <td>Sell, resale, rent, lease, license, or sub-license</td>
                        <td className="text-danger">❌</td>
                        <td className="text-danger">❌</td>
                      </tr>
                    </tbody>
                  </table>
                  <h4 className='mt-4'>Single License</h4>
                  <ol>
                    <li>The Single License grants you, the purchaser, an ongoing, non-exclusive, worldwide license to make use of the item you have purchased.</li>
                    <li>You are licensed to use the Item to create one End Product for yourself or for one client (a “single application”), and the End Product can be distributed for Free.</li>
                    <li><p className='fw-bold text-secondary'>You can…</p></li>
                      <ol>
                        <li>Create one End Product for a client, transfer that End Product to your client, charge them for your services. The license is then transferred to the client.</li>
                        <li>Make unlimited copies of the single End Product as long as the End Product is distributed for free.</li>
                        <li>Modify or manipulate the Item or combine the Item with other works and make a derivative work from it. The resulting works are subject to the terms of this license. This clause applies to extracting single components from the Item and using it in derivative works as well.</li>
                      </ol>
                      <li><p className='fw-bold text-secondary'>You Cannot...</p></li>
                      <ol>
                        <li>Sell the End Product except to one client.</li>
                        <li>Re-distribute the Item’s source, modified or not, even if the Item is modified.</li>
                        <li>Use the Item in any application allowing an End User to customize the Item, like “build it yourself” or “theme generators”.</li>
                        <li>Allow the End User of the End Product to access the Item’s source and use it separately from the End Product.</li>
                      </ol>
                      <li>If an Item contains code, images, or content sourced from elsewhere under a different license, that item retains its original license. The license for the code, images, or content will be noted by the HTML Codex in that Item description. You are responsible for adhering to the original license of the code, image, or content if necessary. Eg: Some Item contains premium stock photos which are not distributed with the Item. You need to purchase them separately from the corresponding stock photo website.</li>
                      <li>This license can be terminated if you breach it and you lose the right to distribute the End Product until the Item has been fully removed from the End Product.</li>
                      <li>HTML Codex retains ownership of the Item, but grants you the license on these terms. This license is between HTML Codex and you.</li>
                  </ol>
                  <h4 className='mt-4'>Multiple License</h4>
                  <ol>
                    <li>The Multiple License grants you, the purchaser, an ongoing, non-exclusive, worldwide license to make use of the item you have purchased.</li>
                    <li>You are licensed to use the Item to create multiple End Products for yourself or for multiple clients and the End Product can be distributed for Free.</li>
                    <li><p className='fw-bold text-secondary'>You Can...</p></li>
                    <ol>
                      <li>Create multiple End Products for multiple clients, transfer that End Products to your clients, charge them for your services. The license is then transferred to the clients. The equivalent of the Single License is granted to the clients. They do not assume the multiple use nature of the Multiple License.</li>
                      <li>Make multiple copies of the End Products as long as the End Products is distributed for free.</li>
                      <li>Modify or manipulate the Item or combine the Item with other works and make a derivative work from it. The resulting works are subject to the terms of this license. This clause applies to extracting single components from the Item and using it in derivative works as well.</li>
                    </ol>
                    <li><p classname='fw-bold text-secondary'>You Cannot...</p></li>
                    <ol>
                      <li>Sell the End Product except to clients.</li>
                      <li>Re-distribute the Item’s source, modified or not, even if the Item is modified.</li>
                      <li>Use the Item in any application allowing an End User to customize the Item, like “build it yourself” or “theme generators”.</li>
                      <li>Allow the End User of the End Product to access the Item’s source and use it separately from the End Product.</li>
                    </ol>
                    <li>If an Item contains code, images, or content sourced from elsewhere under a different license, that item retains its original license. The license for the code, images, or content will be noted by the HTML Codex in that Item description. You are responsible for adhering to the original license of the code, image, or content if necessary. Eg: Some Item contains premium stock photos which are not distributed with the Item. You need to purchase them separately from the corresponding stock photo website.</li>
                    <li>This license can be terminated if you breach it and you lose the right to distribute the End Product until the Item has been fully removed from the End Product.</li>
                    <li>HTML Codex retains ownership of the Item, but grants you the license on these terms. This license is between HTML Codex and you.</li>
                  </ol>

                  <h4 className='mt-4'>Definitions:</h4>
                  <ol className='mt-4'>
                    <li>Item is the purchased digital work.</li>
                    <li>End Product is a customized implementation of the Item.</li>
                    <li>End User is a user of the End Product.</li>
                    <li>Client is a contracted employer of the license holder</li>
                  </ol>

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

export default TemplateLicense