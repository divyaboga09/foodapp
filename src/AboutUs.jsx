
import React from 'react';
import './AboutUs.css';

import {
  FaUtensils,
  FaHeart,
  FaLeaf,
  FaShoppingBag,
  FaStar,
  FaSmile
} from 'react-icons/fa';

function AboutUs() {
  return (
    <div className="about-page">

      {/* Hero Section */}
      <section className="about-hero">
        <div className="hero-content">
          <span className="hero-tag">WELCOME TO FOODMASTI</span>

          <h1>
            Good Food.<br />
            Great Mood.
          </h1>

          <p>
            Bringing happiness to your plate with delicious food,
            refreshing drinks and delightful desserts.
          </p>

          <div className="hero-highlight">
            <FaHeart /> Made with love, served with happiness!
          </div>
        </div>

        <div className="hero-visual">
          <div className="food-circle">
            <FaUtensils />
            <span>FoodMasti</span>
          </div>
          <div className="floating-food food-one">🍕</div>
          <div className="floating-food food-two">🍔</div>
          <div className="floating-food food-three">🍰</div>
          <div className="floating-food food-four">🥤</div>
        </div>
      </section>

      {/* About Section */}
      <section className="about-intro">
        <span className="section-label">WHO WE ARE</span>
        <h2>Welcome to FoodMasti!</h2>

        <p>
          FoodMasti is your destination for tasty food and refreshing
          drinks. We bring together a variety of vegetarian,
          non-vegetarian, desserts and beverages in one place.
          Our goal is to make your food ordering experience simple,
          enjoyable and convenient.
        </p>
      </section>

      {/* Features */}
      <section className="about-features">
        <div className="feature-card">
          <div className="feature-icon">
            <FaUtensils />
          </div>
          <h3>Variety of Food</h3>
          <p>
            Explore delicious vegetarian and non-vegetarian dishes,
            desserts and drinks.
          </p>
        </div>

        <div className="feature-card">
          <div className="feature-icon">
            <FaShoppingBag />
          </div>
          <h3>Easy Ordering</h3>
          <p>
            Browse your favourites and add items to your cart
            with just a click.
          </p>
        </div>

        <div className="feature-card">
          <div className="feature-icon">
            <FaLeaf />
          </div>
          <h3>Something for Everyone</h3>
          <p>
            Find something delicious for every taste and every craving.
          </p>
        </div>
      </section>

      {/* Mission */}
      <section className="about-mission">
        <div className="mission-icon">
          <FaHeart />
        </div>

        <div>
          <span className="section-label">OUR MISSION</span>
          <h2>Making Every Meal Special</h2>
          <p>
            Our mission is to make food selection and ordering
            simple, convenient and enjoyable. We want every visit
            to FoodMasti to bring a little more happiness to your day.
          </p>
        </div>
      </section>

      {/* Closing Section */}
      <section className="about-ending">
        <FaStar className="ending-star" />
        <h2>Good Food, Happy Moments!</h2>
        <p>
          Thank you for being a part of the FoodMasti journey.
        </p>
        <div className="ending-love">
          <FaSmile /> Eat well. Stay happy. Enjoy FoodMasti!
        </div>
      </section>

    </div>
  );
}

export default AboutUs;
