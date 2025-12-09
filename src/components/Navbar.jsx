import React from "react";
import BannerSection  from "./BannerSection.jsx";
const Navbar = () => {
  return (
    
    <div className="container-fluid">
      <div className="row py-3">
        <div className="d-flex justify-content-center justify-content-sm-between align-items-center">
          <nav className="main-menu navbar navbar-expand-lg d-flex">
            <button
              className="navbar-toggler"
              type="button"
              data-bs-toggle="offcanvas"
              data-bs-target="#offcanvasNavbar"
            >
              <span className="navbar-toggler-icon"></span>
            </button>

            <div className="offcanvas offcanvas-end" id="offcanvasNavbar">
              <div className="offcanvas-header justify-content-center">
                <button
                  type="button"
                  className="btn-close"
                  data-bs-dismiss="offcanvas"
                ></button>
              </div>

              <div className="offcanvas-body">
                <select className="filter-categories border-0 mb-0 me-5">
                  <option>Shop by Departments</option>
                  <option>Groceries</option>
                  <option>Drinks</option>
                  <option>Chocolates</option>
                </select>

                <ul className="navbar-nav gap-md-3 list-unstyled mb-0">
                  <li className="nav-item">
                    <a href="#women" className="nav-link">Women</a>
                  </li>
                  <li className="nav-item">
                    <a href="#men" className="nav-link">Men</a>
                  </li>
                  <li className="nav-item">
                    <a href="#kids" className="nav-link">Kids</a>
                  </li>
                  <li className="nav-item">
                    <a href="#accessories" className="nav-link">Accessories</a>
                  </li>

                  <li className="nav-item dropdown">
                    <a
                      className="nav-link dropdown-toggle"
                      id="pages"
                      data-bs-toggle="dropdown"
                    >
                      Pages
                    </a>

                    <ul className="dropdown-menu">
                      <li><a className="dropdown-item" href="#">About Us</a></li>
                      <li><a className="dropdown-item" href="#">Shop</a></li>
                      <li><a className="dropdown-item" href="#">Single Product</a></li>
                      <li><a className="dropdown-item" href="#">Cart</a></li>
                      <li><a className="dropdown-item" href="#">Checkout</a></li>
                      <li><a className="dropdown-item" href="#">Blog</a></li>
                    </ul>
                  </li>

                  <li className="nav-item">
                    <a href="#brand" className="nav-link">Brand</a>
                  </li>

                  <li className="nav-item">
                    <a href="#sale" className="nav-link">Sale</a>
                  </li>

                  <li className="nav-item">
                    <a href="#blog" className="nav-link">Blog</a>
                  </li>
                </ul>
              </div>
            </div>
          </nav>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
