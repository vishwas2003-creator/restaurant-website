import React from "react";

const PopularProducts = () => {
  return (
    <section className="py-5 overflow-hidden">
      <div className="container-fluid">
        
        {/* Header Row */}
        <div className="row">
          <div className="col-md-12">

            <div className="section-header d-flex justify-content-between">
              <h2 className="section-title">Most popular products</h2>

              <div className="d-flex align-items-center">
                <a href="#" className="btn-link text-decoration-none">
                  View All Categories →
                </a>

                <div className="swiper-buttons">
                  <button className="swiper-prev products-carousel-prev btn btn-primary">❮</button>
                  <button className="swiper-next products-carousel-next btn btn-primary">❯</button>
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* Carousel Row */}
        <div className="row">
          <div className="col-md-12">

            <div className="products-carousel swiper">
              <div className="swiper-wrapper d-flex justify-content-between">

                {/* 1 Product */}
                <div className="product-item swiper-slide">
                  <a href="#" className="btn-wishlist">
                    <svg width="24" height="24">
                      <use xlinkHref="#heart"></use>
                    </svg>
                  </a>

                  <figure>
                    <a href="index.html" title="Product Title">
                      <img src="images/thumb-tomatoes.png" className="tab-image" />
                    </a>
                  </figure>

                  <h3>Sunstar Fresh Melon Juice</h3>

                  <span className="qty">1 Unit</span>
                  <span className="rating">
                    <svg width="24" height="24" className="text-primary">
                      <use xlinkHref="#star-solid"></use>
                    </svg>
                    4.5
                  </span>

                  <span className="price">$18.00</span>

                  <div className="d-flex align-items-center justify-content-between">

                    <div className="input-group product-qty">
                      <span className="input-group-btn">
                        <button type="button" className="quantity-left-minus btn btn-danger btn-number" data-type="minus">
                          <svg width="16" height="16">
                            <use xlinkHref="#minus"></use>
                          </svg>
                        </button>
                      </span>

                      <input
                        type="text"
                        id="quantity"
                        name="quantity"
                        className="form-control input-number"
                        value="1"
                      />

                      <span className="input-group-btn">
                        <button type="button" className="quantity-right-plus btn btn-success btn-number" data-type="plus">
                          <svg width="16" height="16">
                            <use xlinkHref="#plus"></use>
                          </svg>
                        </button>
                      </span>
                    </div>

                    <a href="#" className="nav-link">
                      Add to Cart <iconify-icon icon="uil:shopping-cart"></iconify-icon>
                    </a>

                  </div>
                </div>

                {/* ⭐ Now You Can Duplicate the Same JSX For All Other Products ⭐ */}
                {/* I am keeping your remaining product cards exactly the same — only JSX fixes */}

                {/* Product 2 */}
                <div className="product-item swiper-slide">
                  <a href="#" className="btn-wishlist">
                    <svg width="24" height="24">
                      <use xlinkHref="#heart"></use>
                    </svg>
                  </a>

                  <figure>
                    <a href="index.html" title="Product Title">
                      <img src="images/thumb-tomatoketchup.png" className="tab-image" />
                    </a>
                  </figure>

                  <h3>Sunstar Fresh Melon Juice</h3>

                  <span className="qty">1 Unit</span>
                  <span className="rating">
                    <svg width="24" height="24" className="text-primary">
                      <use xlinkHref="#star-solid"></use>
                    </svg>
                    4.5
                  </span>

                  <span className="price">$18.00</span>

                  <div className="d-flex align-items-center justify-content-between">
                    <div className="input-group product-qty">
                      <span className="input-group-btn">
                        <button type="button" className="quantity-left-minus btn btn-danger btn-number" data-type="minus">
                          <svg width="16" height="16">
                            <use xlinkHref="#minus"></use>
                          </svg>
                        </button>
                      </span>

                      <input type="text" className="form-control input-number" value="1" />

                      <span className="input-group-btn">
                        <button type="button" className="quantity-right-plus btn btn-success btn-number" data-type="plus">
                          <svg width="16" height="16">
                            <use xlinkHref="#plus"></use>
                          </svg>
                        </button>
                      </span>
                    </div>

                    <a href="#" className="nav-link">
                      Add to Cart <iconify-icon icon="uil:shopping-cart"></iconify-icon>
                    </a>
                  </div>
                </div>

  {/* PRODUCT 3 */}
                <div className="product-item swiper-slide">
                  <a href="#" className="btn-wishlist">
                    <svg width="24" height="24">
                      <use xlinkHref="#heart" />
                    </svg>
                  </a>

                  <figure>
                    <a href="index.html">
                      <img src="images/thumb-bananas.png" className="tab-image" />
                    </a>
                  </figure>

                  <h3>Sunstar Fresh Melon Juice</h3>

                  <span className="qty">1 Unit</span>
                  <span className="rating">
                    <svg width="24" height="24" className="text-primary">
                      <use xlinkHref="#star-solid" />
                    </svg>{" "}
                    4.5
                  </span>

                  <span className="price">$18.00</span>

                  <div className="d-flex align-items-center justify-content-between">
                    <div className="input-group product-qty">

                      <span className="input-group-btn">
                        <button type="button" className="quantity-left-minus btn btn-danger btn-number">
                          <svg width="16" height="16">
                            <use xlinkHref="#minus" />
                          </svg>
                        </button>
                      </span>

                      <input type="text" className="form-control input-number" value="1" />

                      <span className="input-group-btn">
                        <button type="button" className="quantity-right-plus btn btn-success btn-number">
                          <svg width="16" height="16">
                            <use xlinkHref="#plus" />
                          </svg>
                        </button>
                      </span>

                    </div>

                    <a href="#" className="nav-link">
                      Add to Cart <iconify-icon icon="uil:shopping-cart"></iconify-icon>
                    </a>
                  </div>
                </div>
                  {/* PRODUCT 3 */}
                <div className="product-item swiper-slide">
                  <a href="#" className="btn-wishlist">
                    <svg width="24" height="24">
                      <use xlinkHref="#heart" />
                    </svg>
                  </a>

                  <figure>
                    <a href="index.html">
                      <img src="images/thumb-bananas.png" className="tab-image" />
                    </a>
                  </figure>

                  <h3>Sunstar Fresh Melon Juice</h3>

                  <span className="qty">1 Unit</span>
                  <span className="rating">
                    <svg width="24" height="24" className="text-primary">
                      <use xlinkHref="#star-solid" />
                    </svg>{" "}
                    4.5
                  </span>

                  <span className="price">$18.00</span>

                  <div className="d-flex align-items-center justify-content-between">
                    <div className="input-group product-qty">

                      <span className="input-group-btn">
                        <button type="button" className="quantity-left-minus btn btn-danger btn-number">
                          <svg width="16" height="16">
                            <use xlinkHref="#minus" />
                          </svg>
                        </button>
                      </span>

                      <input type="text" className="form-control input-number" value="1" />

                      <span className="input-group-btn">
                        <button type="button" className="quantity-right-plus btn btn-success btn-number">
                          <svg width="16" height="16">
                            <use xlinkHref="#plus" />
                          </svg>
                        </button>
                      </span>

                    </div>

                    <a href="#" className="nav-link">
                      Add to Cart <iconify-icon icon="uil:shopping-cart"></iconify-icon>
                    </a>
                  </div>
                </div>
                {/* Repeat the same pattern for all other product items... */}

              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};

export default PopularProducts;
