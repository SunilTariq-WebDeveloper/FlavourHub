import React from "react";
import Hero from "../components/Hero";
import FeaturedMenu from "./FeaturedMenu";
import SpecialOffers from "./SpecialOffer";
import Testimonials from "./Testimonials";
import WhyChooseUs from "./WhyChooseUs";
import Menu from "./Menu";

const Home = ({ addToCart }) => {
  return (
    <main>
      <Hero />
      <FeaturedMenu addToCart={addToCart} />
      <WhyChooseUs />
      <SpecialOffers />
      <Testimonials />
    </main>
  );
};

export default Home;
