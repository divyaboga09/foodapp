
import React from 'react';
import './Home.css';

function Home() {
  return (
    <div className="food-home">

      <section className="food-hero">

        <div className="hero-text">
          <h1>
            <span>Quick</span> and <span>Tasty</span>
            <br />
            <span>Food Delivered</span> with a
            <br />
            <span>Dash of</span> Speed
          </h1>

          <p>
            Enjoy delicious meals, explore your favourite dishes
            and make every moment special with FoodDash.
          </p>
        </div>

        <div className="hero-food-image">
          <img
            src="https://masalapolska.com/assets/indian_thali_meal_top_down-BK7jUhaG.png"
            alt="Traditional Indian Thali"
          />
        </div>

      </section>

    </div>
  );
}

export default Home;
