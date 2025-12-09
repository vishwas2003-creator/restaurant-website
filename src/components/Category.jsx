import React from "react";
import { FaArrowRight } from "react-icons/fa";

const Category = () => {
  const categories = [
    { title: "Fruits & Veges", img: "/images/icon-vegetables-broccoli.png" },
    { title: "Breads & Sweets", img: "/images/icon-bread-baguette.png" },
    { title: "Soft Drinks", img: "/images/icon-soft-drinks-bottle.png" },
    { title: "Wine & Beverages", img: "/images/icon-wine-glass-bottle.png" },
    { title: "Animal Products", img: "/images/icon-animal-products-drumsticks.png" },
    { title: "Breads & Herbs", img: "/images/icon-bread-herb-flour.png" },
    { title: "Veges 2", img: "/images/icon-vegetables-broccoli.png" },
  ];

  return (
    <section className="py-5 overflow-hidden">
      <div className="container-fluid">
        {/* Header */}
        <div className="section-header d-flex flex-wrap justify-content-between mb-5">
          <h2 className="section-title">Category</h2>
          <div className="d-flex align-items-center">
            <a href="#" className="btn-link text-decoration-none">
              View All Categories →
            </a>
          </div>
        </div>

        {/* Categories List */}
        <div className="row">
          {categories.map((cat, index) => (
            <div key={index} className="col-6 col-sm-4 col-md-3 mb-4">
              <div className="category-item text-center p-3 border rounded">
                <img src={cat.img} alt={cat.title} className="img-fluid mb-2" />
                <h3 className="category-title">{cat.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Brands = () => {
  const brands = [
    { title: "Honey best nectar you wish to get", subtitle: "Amber Jar", img: "/images/product-thumb-11.jpg" },
    { title: "Honey best nectar you wish to get", subtitle: "Amber Jar", img: "/images/product-thumb-12.jpg" },
    { title: "Honey best nectar you wish to get", subtitle: "Amber Jar", img: "/images/product-thumb-13.jpg" },
    { title: "Honey best nectar you wish to get", subtitle: "Amber Jar", img: "/images/product-thumb-14.jpg" },
  ];

  return (
    <section className="py-5 overflow-hidden">
      <div className="container-fluid">
        {/* Header */}
        <div className="section-header d-flex flex-wrap justify-content-between mb-5">
          <h2 className="section-title">Newly Arrived Brands</h2>
          <div className="d-flex align-items-center">
            <a href="#" className="btn-link text-decoration-none">
              View All Brands →
            </a>
          </div>
        </div>

        {/* Brands List */}
        <div className="row">
          {brands.map((brand, index) => (
            <div key={index} className="col-12 col-sm-6 col-md-4 col-lg-3 mb-4">
              <div className="card p-3 rounded-4 shadow border-0">
                <div className="row g-0">
                  <div className="col-4">
                    <img src={brand.img} className="img-fluid rounded" alt={brand.title} />
                  </div>
                  <div className="col-8">
                    <div className="card-body py-0">
                      <p className="text-muted mb-0">{brand.subtitle}</p>
                      <h5 className="card-title">{brand.title}</h5>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export { Category, Brands };
