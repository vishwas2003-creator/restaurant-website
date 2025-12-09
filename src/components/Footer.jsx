import React from "react";

const Footer = () => {
  return (
    <>
      <footer className="py-5">
        <div className="container-fluid">
          <div className="row">

            {/* Logo + Social Icons */}
            <div className="col-lg-3 col-md-6 col-sm-6">
              <div className="footer-menu">
                <img src="images/logo.png" alt="logo" />
                <div className="social-links mt-5">
                  <ul className="d-flex list-unstyled gap-2">

                    <li>
                      <a href="#" className="btn btn-outline-light">
                        {/* Facebook */}
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24">
                          <path fill="currentColor" d="M15.12 5.32H17V2.14A26.11 26.11 0 0 0 14.26 2c-2.72 0-4.58 1.66-4.58 4.7v2.62H6.61v3.56h3.07V22h3.68v-9.12h3.06l.46-3.56h-3.52V7.05c0-1.05.28-1.73 1.76-1.73Z" />
                        </svg>
                      </a>
                    </li>

                    <li>
                      <a href="#" className="btn btn-outline-light">
                        {/* Twitter */}
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24">
                          <path fill="currentColor" d="M22.991 3.95a1 1 0 0 0-1.51-.86a7.48 7.48 0 0 1-1.874.794a5.152 5.152 0 0 0-3.374-1.242a5.232 5.232 0 0 0-5.223 5.063..." />
                        </svg>
                      </a>
                    </li>

                    <li>
                      <a href="#" className="btn btn-outline-light">
                        {/* YouTube */}
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24">
                          <path fill="currentColor" d="M23 9.71a8.5 8.5 0 0 0-.91-4.13..." />
                        </svg>
                      </a>
                    </li>

                    <li>
                      <a href="#" className="btn btn-outline-light">
                        {/* Instagram */}
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24">
                          <path fill="currentColor" d="M17.34 5.46a1.2 1.2 0 1 0 1.2 1.2..." />
                        </svg>
                      </a>
                    </li>

                    <li>
                      <a href="#" className="btn btn-outline-light">
                        {/* Pinterest */}
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24">
                          <path fill="currentColor" d="M1.04 17.52q.1-.16.32-.02..." />
                        </svg>
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Menu 1 */}
            <div className="col-md-2 col-sm-6">
              <div className="footer-menu">
                <h5 className="widget-title text-dark">Ultras</h5>
                <ul className="menu-list list-unstyled">
                  <li className="menu-item"><a href="#" className="nav-link">About us</a></li>
                  <li className="menu-item"><a href="#" className="nav-link">Conditions</a></li>
                  <li className="menu-item"><a href="#" className="nav-link">Our Journals</a></li>
                  <li className="menu-item"><a href="#" className="nav-link">Careers</a></li>
                  <li className="menu-item"><a href="#" className="nav-link">Affiliate Programme</a></li>
                  <li className="menu-item"><a href="#" className="nav-link">Ultras Press</a></li>
                </ul>
              </div>
            </div>

            {/* Menu 2 */}
            <div className="col-md-2 col-sm-6">
              <div className="footer-menu">
                <h5 className="widget-title text-dark">Customer Service</h5>
                <ul className="menu-list list-unstyled">
                  <li className="menu-item"><a href="#" className="nav-link">FAQ</a></li>
                  <li className="menu-item"><a href="#" className="nav-link">Contact</a></li>
                  <li className="menu-item"><a href="#" className="nav-link">Privacy Policy</a></li>
                  <li className="menu-item"><a href="#" className="nav-link">Returns & Refunds</a></li>
                  <li className="menu-item"><a href="#" className="nav-link">Cookie Guidelines</a></li>
                  <li className="menu-item"><a href="#" className="nav-link">Delivery Information</a></li>
                </ul>
              </div>
            </div>

            {/* Menu 3 */}
            <div className="col-md-2 col-sm-6">
              <div className="footer-menu">
                <h5 className="widget-title text-dark">Customer Service</h5>
                <ul className="menu-list list-unstyled">
                  <li className="menu-item"><a href="#" className="nav-link">FAQ</a></li>
                  <li className="menu-item"><a href="#" className="nav-link">Contact</a></li>
                  <li className="menu-item"><a href="#" className="nav-link">Privacy Policy</a></li>
                  <li className="menu-item"><a href="#" className="nav-link">Returns & Refunds</a></li>
                  <li className="menu-item"><a href="#" className="nav-link">Cookie Guidelines</a></li>
                  <li className="menu-item"><a href="#" className="nav-link">Delivery Information</a></li>
                </ul>
              </div>
            </div>

            {/* Subscribe Section */}
            <div className="col-lg-3 col-md-6 col-sm-6">
              <div className="footer-menu">
                <h5 className="widget-title text-dark">Subscribe Us</h5>
                <p>
                  Subscribe to our newsletter to get updates about our grand offers.
                </p>
                <form className="d-flex mt-3 gap-0" role="newsletter">
                  <input
                    className="form-control rounded-start rounded-0 bg-light"
                    type="email"
                    placeholder="Email Address"
                  />
                  <button className="btn btn-dark rounded-end rounded-0" type="submit">
                    Subscribe
                  </button>
                </form>
              </div>
            </div>

          </div>
        </div>
      </footer>

      <div id="footer-bottom">
        <div className="container-fluid">
          <div className="row">
            <div className="col-md-6 copyright">
              <p>© 2023 Foodmart. All rights reserved.</p>
            </div>
            <div className="col-md-6 credit-link text-start text-md-end">
              <p>
                Free HTML Template by{" "}
                <a href="https://templatesjungle.com/">TemplatesJungle</a> Distributed by{" "}
                <a href="https://themewagon.com">ThemeWagon</a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Footer;
