import React, { useState } from "react";


// Sample product data
const productsData = [
  {
    id: 1,
    name: "Sunstar Fresh Melon Juice",
    img: "/images/thumb-bananas.png",
    qty: "1 Unit",
    rating: 4.5,
    price: "$18.00",
    discount: "-30%",
    category: "all",
  },
  {
    id: 2,
    name: "Sunstar Fresh Melon Juice",
    img: "/images/thumb-biscuits.png",
    qty: "1 Unit",
    rating: 4.5,
    price: "$18.00",
    discount: "-30%",
    category: "all",
  },
  {
    id: 3,
    name: "Sunstar Fresh Melon Juice",
    img: "/images/thumb-cucumber.png",
    qty: "1 Unit",
    rating: 4.5,
    price: "$18.00",
    discount: null,
    category: "fruits",
  },
  {
    id: 4,
    name: "Sunstar Fresh Melon Juice",
    img: "/images/thumb-milk.png",
    qty: "1 Unit",
    rating: 4.5,
    price: "$18.00",
    discount: null,
    category: "juices",
  },
  
    {
    id: 4,
    name: "Sunstar Fresh Melon Juice",
    img: "/images/thumb-bananas.png",
    qty: "1 Unit",
    rating: 4.5,
    price: "$18.00",
    discount: null,
    category: "juices",
  },  {
    id: 4,
    name: "Sunstar Fresh Melon Juice",
 img: "/images/thumb-biscuits.png",
    qty: "1 Unit",
    rating: 4.5,
    price: "$18.00",
    discount: null,
    category: "juices",
  },  {
    id: 4,
    name: "Sunstar Fresh Melon Juice",
    img: "/images/thumb-cucumber.png",
    qty: "1 Unit",
    rating: 4.5,
    price: "$18.00",
    discount: null,
    category: "juices",
  },  {
    id: 4,
    name: "Sunstar Fresh Melon Juice",
    img: "/images/thumb-milk.png",
    qty: "1 Unit",
    rating: 4.5,
    price: "$18.00",
    discount: null,
    category: "juices",
  },
    {
    id: 4,
    name: "Sunstar Fresh Melon Juice",
   img: "/images/thumb-bananas.png",
    qty: "1 Unit",
    rating: 4.5,
    price: "$18.00",
    discount: null,
    category: "juices",
  },
    {
    id: 4,
    name: "Sunstar Fresh Melon Juice",
   img: "/images/thumb-biscuits.png",
    qty: "1 Unit",
    rating: 4.5,
    price: "$18.00",
    discount: null,
    category: "juices",
  },
  // Add more products here...
];

const TrendingProducts = () => {
  const [activeTab, setActiveTab] = useState("all");

  // Filter products based on selected tab
  const filteredProducts =
    activeTab === "all"
      ? productsData
      : productsData.filter((p) => p.category === activeTab);

  return (
    <section className="py-5 trending-products">
      <div className="container-fluid">
        <div className="row">
          <div className="col-md-12">
            <div className="bootstrap-tabs product-tabs">
              <div className="tabs-header d-flex justify-content-between border-bottom my-5">
                <h3>Trending Products</h3>
                <nav>
                  <div className="nav nav-tabs">
                    {["all", "fruits", "juices"].map((tab) => (
                      <button
                        key={tab}
                        className={`nav-link text-uppercase fs-6 ${
                          activeTab === tab ? "active" : ""
                        }`}
                        onClick={() => setActiveTab(tab)}
                      >
                        {tab === "all"
                          ? "All"
                          : tab === "fruits"
                          ? "Fruits & Veges"
                          : "Juices"}
                      </button>
                    ))}
                  </div>
                </nav>
              </div>

              <div className="tab-content">
                <div className="tab-pane fade show active">
                  <div className="product-grid row row-cols-1 row-cols-sm-2 row-cols-md-3 row-cols-lg-4 row-cols-xl-5">
                    {filteredProducts.map((product) => (
                      <div className="col" key={product.id}>
                        <div className="product-item position-relative">
                          {product.discount && (
                            <span className="badge bg-success position-absolute m-3">
                              {product.discount}
                            </span>
                          )}
                          <a href="#" className="btn-wishlist">
                            <svg width="24" height="24">
                              <use xlinkHref="#heart"></use>
                            </svg>
                          </a>
                          <figure>
                            <a href="#" title={product.name}>
                              <img
                                src={product.img}
                                alt={product.name}
                                className="tab-image"
                              />
                            </a>
                          </figure>
                          <h3>{product.name}</h3>
                          <span className="qty">{product.qty}</span>
                          <span className="rating">
                            <svg
                              width="24"
                              height="24"
                              className="text-primary"
                            >
                              <use xlinkHref="#star-solid"></use>
                            </svg>{" "}
                            {product.rating}
                          </span>
                          <span className="price">{product.price}</span>
                          <div className="d-flex align-items-center justify-content-between mt-2">
                            <div className="input-group product-qty">
                              <button className="btn btn-danger btn-number">
                                <svg width="16" height="16">
                                  <use xlinkHref="#minus"></use>
                                </svg>
                              </button>
                              <input
                                type="text"
                                className="form-control input-number"
                                value="1"
                              />
                              <button className="btn btn-success btn-number">
                                <svg width="16" height="16">
                                  <use xlinkHref="#plus"></use>
                                </svg>
                              </button>
                            </div>
                            <a href="#" className="nav-link">
                              Add to Cart{" "}
                              <iconify-icon icon="uil:shopping-cart"></iconify-icon>
                            </a>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrendingProducts;
