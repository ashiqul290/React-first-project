import React from "react";

const BannarArea = () => {
  return (
    <>
      <div className="bannar-area">
        <div className="containar">
          <ul className="top_bar">
            <li>
              <a href="">Best Sellers</a>
            </li>
            <li>
              <a href="">Gift Ideas</a>
            </li>
            <li>
              <a href="">New Releases</a>
            </li>
            <li>
              <a href="">Today's Deals</a>
            </li>
            <li>
              <a href="">Customer Service</a>
            </li>
          </ul>
        </div>
        <a href="" className="logo">
          Eflyer
        </a>

        <div className="header-selection">
          <div className="menu-bar">
            <i className="fa-solid fa-bars"></i>
            <div className="drubdaun">
              <ul className="navbar">
                <li>
                  <a href="">Home</a>
                </li>
                <li>
                  <a href="">Fashion</a>
                </li>
                <li>
                  <a href="">Electronic</a>
                </li>
                <li>
                  <a href="">Jewellery</a>
                </li>
              </ul>
            </div>
          </div>
          <div className="category">
            <select name="all" id="All">
              <option value="" className="Category">
                All Category
              </option>
              <option value="" className="Category">
                action
              </option>
              <option value="" className="Category">
                action
              </option>
              <option value="" className="Category">
                action
              </option>
            </select>
          </div>

          <div className="search-bar">
            <input type="search" placeholder="search this blog" />
            <button className="btn">
              <i className="fa-solid fa-magnifying-glass"></i>
            </button>
          </div>

          <div className="lang">
            <select name="" id="lang1">
              <option value="" className="select">
                English
              </option>
              <option value="" className="select">
                Bangla
              </option>
            </select>
          </div>

          <div className="cart">
            <a href="">
              <i className="fa-solid fa-cart-shopping"></i>
              <p>CART</p>
            </a>
          </div>
          <div className="cart">
            <a href="">
              <i className="fa-solid fa-user"></i>
              <p>Profile</p>
            </a>
          </div>
        </div>
        <div className="adds">
          <div className="adds-area">
            <h3 className="adds-area">
              GET START <br /> YOUR FAVRIT SHOPING
            </h3>

            <button className="sell"> BUY NOW</button>
          </div>
        </div>
      </div>


      
    </>
  );
};

export default BannarArea;
