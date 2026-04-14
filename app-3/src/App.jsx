import React from 'react';
import './server'
import MainNews from "./components/MainNews";
import PopularNews from "./components/PopularNews";
import NewsCategories from "./components/NewsCategories";
import QuoteSection from "./components/QuoteSection";
import Video from "./components/Video";
import Footer from "./components/Footer";

function App(props) {
    return (
        <div className="site-wrap">
            <header />

            <main className="container-fluid px-lg-4 py-4">
                <MainNews />

              <PopularNews />

                <NewsCategories />

              <QuoteSection />

                <Video />


            </main>

            <Footer />
        </div>
    );
}

export default App;


