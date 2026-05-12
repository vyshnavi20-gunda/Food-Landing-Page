import Navbar from "../components/navbar/Navbar";

import Hero from "../components/hero/Hero";

import FeaturedDishes from "../components/featuredDishes/FeaturedDishes";

import Reviews from "../components/reviews/Reviews";

import Footer from "../components/footer/Footer";

function Home() {
    return (
        <>
            <Navbar />

            <Hero />

            <FeaturedDishes />

            <Reviews />

            <Footer />
        </>
    );
}

export default Home;