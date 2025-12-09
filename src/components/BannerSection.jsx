
import React from "react";
import { FaArrowRight } from "react-icons/fa";
import '../App.css'
const BannerSection = () => {
  return (
    <section
      className="py-3 "
      style={{
        backgroundImage: "url('/images/background-pattern.jpg')",
        backgroundRepeat: "no-repeat",
        backgroundSize: "cover",
      }}
    >
      <div className="container-fluid ">
        <div className="row">
          <div className="col-md-12">
            <div className="banner-blocks d-flex  gap-5 " style={{ width: "100%" }}>

              {/* Block 1 */}
              <div className="banner-ad large bg-info block-1 rounded-3 
              " style={{ width: "60%" }}>
                <div className="row banner-content p-5 align-items-center">
                  <div className="content-wrapper col-md-7">
                    <div className="categories my-3 fw-bold">100% natural</div>
                    <h3 className="display-4 fw-bold">Fresh Smoothie & Summer Juice</h3>
                    <p>
                      Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                      Dignissim massa diam elementum.
                    </p>
                    <a
                      href="#"
                      className="btn btn-outline-dark btn-lg text-uppercase fs-6 rounded-1 px-4 py-3 mt-3"
                    >
                      Shop Now
                    </a>
                  </div>

                  <div className="img-wrapper col-md-5 text-center">
                    <img
                      src="/images/product-thumb-1.png"
                      alt="product"
                      className="img-fluid"
                    />
                  </div>
                </div>
              </div>

              {/* Block 2 */}

              <div className="twobanners d-flex flex-column  gap-3"
               style={{ width: "40%" }}>
              <div
                className="banner-ad bg-success-subtle block-2 rounded-3 mt-3"
                style={{
                  backgroundImage: "url('/images/ad-image-1.png')",
                  backgroundRepeat: "no-repeat",
                  backgroundPosition: "right bottom",
                }}
              >
                <div className="row banner-content p-5 align-items-center">
                  <div className="content-wrapper col-md-7">
                    <div className="categories sale mb-3 pb-3 fw-bold">20% off</div>
                    <h3 className="banner-title fw-bold">Fruits & Vegetables</h3>
                    <a href="#" className="d-flex align-items-center nav-link fw-semibold">
                      Shop Collection <FaArrowRight size={18} className="ms-2" />
                    </a>
                  </div>
                </div>
              </div>

              {/* Block 3 */}
              <div
                className="banner-ad bg-danger text-white block-3 rounded-3 mt-3"
                style={{
                  backgroundImage: "url('/images/ad-image-2.png')",
                  backgroundRepeat: "no-repeat",
                  backgroundPosition: "right bottom",
                }}
              >
                <div className="row banner-content p-5 align-items-center">
                  <div className="content-wrapper col-md-7">
                    <div className="categories sale mb-3 pb-3 fw-bold">15% off</div>
                    <h3 className="item-title fw-bold">Baked Products</h3>
                    <a href="#" className="d-flex align-items-center nav-link text-white fw-semibold">
                      Shop Collection <FaArrowRight size={18} className="ms-2" />
                    </a>
                  </div>
                </div>
              </div>
</div>
            </div>
            {/* / Banner Blocks */}
          </div>
        </div>
      </div>
    </section>
  );
};

export default BannerSection;
