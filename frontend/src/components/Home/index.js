import React, { useState, useEffect } from "react";
import Popup from "reactjs-popup";
import "reactjs-popup/dist/index.css";

import { RiErrorWarningLine } from "react-icons/ri";
import { IoMdRefresh, IoIosHeart } from "react-icons/io";
import { GrFormPrevious, GrFormNext } from "react-icons/gr";

import "./index.css";

const productsList = [
  { id: 0, image: "/images/image1.png" },
  { id: 1, image: "/images/img16.png" },
  { id: 2, image: "/images/img15.png" },
  { id: 3, image: "/images/img20.png" },
  { id: 4, image: "/images/img14.png" },
  { id: 5, image: "/images/img17.png" },
  { id: 6, image: "/images/img18.png" },
];

const slidesProducts = [
  { id: 7, image: "/images/img1.png" },
  { id: 8, image: "/images/img2.png" },
  { id: 9, image: "/images/img4.png" },
  { id: 10, image: "/images/img5.png" },
  { id: 11, image: "/images/img6.png" },
  { id: 12, image: "/images/img7.png" },
];

const Home = () => {
  const [activeProduct, setActiveProduct] = useState(productsList[0]);
  const [quantity, setQuantity] = useState(1);

  const decreaseQuantity = () => {
    if (quantity > 1) {
      setQuantity((prevQuantity) => prevQuantity - 1);
    }
  };

  const increaseQuantity = () => {
    setQuantity((prevQuantity) => prevQuantity + 1);
  };

  return (
    <div className="home-main-container">
      <div className="home-left-container">
        <div className="product-images-carousel-container">
          <button className="next-pre-button">
            <GrFormPrevious />
          </button>
          <img src={activeProduct.image} alt="product" />
          <button className="next-pre-button">
            <GrFormNext />
          </button>
        </div>
        <div className="product-images-container">
          <div className="first-two-images-container">
            <img src="/images/img1.png" alt="" />
            <img src="/images/img2.png" alt="" />
          </div>
          <div className="big-image-container">
            <img src="/images/img3.png" alt="" />
          </div>
          <div className="four-images-container">
            <img src="/images/img4.png" alt="" />
            <img src="/images/img5.png" alt="" />
            <img src="/images/img6.png" alt="" />
            <img src="/images/img7.png" alt="" />
          </div>
        </div>
      </div>
      <div className="home-right-container">
        <div className="heading-container">
          <p>Manuka Honey</p>
          <p>
            UMF<span className="span-trade">&trade;</span> <span>24+</span>
          </p>
          <p>
            MGO <span>1122+</span>
          </p>
        </div>
        <div className="popup-container">
          <Popup
            trigger={
              <button type="button" className="trigger-button">
                <RiErrorWarningLine className="warning-icon" />
                What is UMF and MGO?
              </button>
            }
            position="bottom left"
            closeOnDocumentClick
          >
            {(close) => (
              <div className="popup-content">
                {/* UMF Section */}
                <div className="info-box">
                  <p>
                    <b>UMF</b> is the strength and purity rating of Manuka
                    honey.
                  </p>
                  <div className="scale">
                    <span className="orange">10+</span>
                    <span className="red">15+</span>
                    <span className="pink">20+</span>
                    <span className="purple">24+</span>
                    <span className="blue">26+</span>
                    <span className="green">28+</span>
                    <span className="navy">30+</span>
                  </div>
                  <p className="note">
                    The higher the number, the greater the potency and rarity of
                    Manuka honey.
                  </p>
                </div>

                {/* MGO Section */}
                <div className="info-box">
                  <p>
                    <b>MGO</b> is the key natural compound that gives Manuka
                    honey its special antibacterial strength.
                  </p>
                  <div className="scale">
                    <span className="orange">263+</span>
                    <span className="red">514+</span>
                    <span className="pink">829+</span>
                    <span className="purple">1122+</span>
                    <span className="blue">1282+</span>
                    <span className="green">1450+</span>
                    <span className="navy">1620+</span>
                  </div>
                  <p className="note">
                    The higher the number, the higher the antibacterial
                    properties in the honey.
                  </p>
                </div>

                {/* Close Button */}
                <button className="close-btn" onClick={close}>
                  Close
                </button>
              </div>
            )}
          </Popup>
        </div>
        <div className="description-container">
          <div className="heading-and-reviews-container">
            <p className="opti-para">The Optimiser</p>
            <div className="heart-and-review-container">
              <p>
                <IoIosHeart fill="#F1B434" className="gold-heart" />
                <IoIosHeart fill="#F1B434" className="gold-heart" />
                <IoIosHeart fill="#F1B434" className="gold-heart" />
                <IoIosHeart fill="#F1B434" className="gold-heart" />
                <IoIosHeart fill="#F1B434" className="gold-heart" />
              </p>
              <p>777 REVIEWS</p>
            </div>
          </div>
          <div className="info-container">
            <p>
              For those times in life when quality comes first. This pure UMF™
              24+ Manuka Honey is powerfully active, sourced from wild and
              rugged locations around Aotearoa New Zealand and great for almost
              all uses. It has a full, delicious flavour and your body will love
              you for it.
            </p>
          </div>
          <div className="descriptions-images">
            <img src="/images/img8.png" alt="" />
            <img src="/images/img9.png" alt="" />
            <img src="/images/img10.png" alt="" />
            <img src="/images/img11.png" alt="" />
            <img src="/images/img12.png" alt="" />
            <img src="/images/img13.png" alt="" />
          </div>
        </div>
        <div className="sizes-container">
          <p>SIZE (SELECT ONE)</p>
          <p>Variant: 125g | 7.7oz</p>
          <div className="size-images-container">
            {productsList.map((each) => (
              <img
                className={activeProduct.id === each.id ? "apply-border" : ""}
                key={each.id}
                src={each.image}
                alt=""
                onClick={() => setActiveProduct(each)}
              />
            ))}
          </div>
        </div>
        <div className="payment-options-container">
          <p className="payment-option-para">PAYMENT OPTIONS (SELECT ONE)</p>
          <div className="payment-buttons-container">
            <button className="gold-button" type="button">
              One-time purchase $55.88 USD
            </button>
            <button className="white-button" type="button">
              Subscribe & save 20% $44.70 USD
            </button>
          </div>
          <div className="what-is-sub-container">
            <IoMdRefresh className="refresh-icon" />
            <p>What is a Subscription?</p>
          </div>
        </div>
        <div className="select-quantity-container">
          <p className="select-quantity-para">SELECT QUANTITY</p>
          <div className="quantity-change-and-add-to-cart-container">
            <div className="plus-and-minus-container">
              <button onClick={decreaseQuantity} type="button">
                -
              </button>
              <p>{quantity}</p>
              <button onClick={increaseQuantity} type="button">
                +
              </button>
            </div>
            <div className="add-to-cart-button-container">
              <button className="add-to-cart-button" type="button">
                ADD TO CART
              </button>
            </div>
          </div>
        </div>
        <div className="bundle-card">
          {/* Top Section */}
          <div className="bundle-header">
            <h3>Beauty Bundle</h3>
          </div>

          {/* Product Images */}
          <div className="bundle-products">
            <div className="bundle-item">
              <img src="/images/img21.png" alt="UMF 20+" />
              <p>UMF 20+</p>
              <select>
                <option>250g</option>
                <option>500g</option>
              </select>
            </div>
            <span className="plus">+</span>
            <div className="bundle-item">
              <img src="/images/img22.png" alt="UMF 24+" />
              <p>UMF 24+</p>
              <select>
                <option>250g</option>
                <option>500g</option>
              </select>
            </div>
            <span className="plus">+</span>
            <div className="bundle-item">
              <img src="/images/img23.png" alt="Wooden Spoon" />
              <p>Wooden Spoon</p>
            </div>
            {/* Price Section */}
            <div className="price-and-add-bundle-cart-container">
              <div className="bundle-price">
                <p className="old-price">$478.75 USD</p>
                <p className="new-price">$430.88 USD</p>
                <p className="save">Save 10%</p>
              </div>
              <button className="bundle-btn">ADD BUNDLE TO CART</button>
            </div>
          </div>

          {/* Rewards */}
          <div className="bundle-reward">
            <img src="/images/img24.png" alt="" />
            <p>
              Colourclub members earn up to <span>56</span> reward points when
              buy this item. Sign up or log in
            </p>
          </div>

          {/* Delivery Info */}
          <div className="bundle-delivery">
            <div>
              <p className="label">DELIVERY</p>
              <p>FREE DELIVERY ON ORDERS OVER $30</p>
            </div>
            <div>
              <p className="label">ESTIMATED DELIVERY DATE:</p>
              <p>Jun 9 - Jun 13</p>
            </div>
          </div>

          <hr />

          {/* Afterpay */}
          <div className="bundle-afterpay">
            <p className="after-apy-para">AFTER PAY</p>
            <p className="after-des">
              or 4 interest-free payments of $13.97 with{" "}
              <span className="dollar">$ </span>{" "}
              <span className="afterpay">Afterpay</span>{" "}
              <RiErrorWarningLine className="one" />
            </p>
          </div>

          <hr />

          {/* UMF Scale */}
          <div className="umf-scale">
            <p className="label">UMF™ SCALE</p>
            <div className="scale-values">
              <span className="b1">UMF™ 10+</span>
              <span className="b2">UMF™ 15+</span>
              <span className="b3">UMF™ 20+</span>
              <span className="highlight">UMF™ 24+</span>
              <span className="b4">UMF™ 26+</span>
              <span className="b5">UMF™ 28+</span>
              <span className="b6">UMF™ 30+</span>
            </div>
          </div>

          {/* Taste Profile */}
          <div className="taste-profile">
            <p className="label">TASTE PROFILE</p>
            <div className="slider">
              <span>Clean & Intense</span>
              <input  type="range" min="0" max="100" step={5} />
              <span>Bold & Intense</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
