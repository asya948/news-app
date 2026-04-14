import React from 'react';
import {newsData} from "../server";

function MainNews(props) {
    const {hero, sideStories, live}=newsData
    return (

        <section className="mb-5">
            <div className="row g-4">
                <div className="col-lg-8">
                    <a href="#" className="hero-main d-block">
                        <img
                            src="https://images.unsplash.com/photo-1529107386315-e1a2ed48a620?auto=format&fit=crop&w=1400&q=80"
                            alt="headline"/>
                        <div className="hero-overlay">
                            <div>
                                <span className="hero-badge">{hero.badge}</span>
                                <h1 className="hero-title">{hero.title}
                                   </h1>
                                <div className="hero-meta">{hero.date} •{hero.time}</div>
                            </div>
                        </div>
                    </a>
                </div>
                <div className="col-lg-4">
                    <div className="row g-3">
                        {
                            sideStories.map(res=>(<div className="col-md-6 col-lg-12">



                                <a href="#" className="side-story d-block">
                                    <img
                                        src={res.image}
                                        alt="story"/>
                                    <h6>{res.title}</h6>
                                    <div className="card-meta">{res.date} • {res.time}</div>
                                </a>
                            </div>))


                        }


                        <div className="col-12">
                            <div className="live-box">
                                <div className="live-top">
                                    <span>{live.title}</span>
                                    <span>● {live.status}</span>
                                </div>
                                <div className="live-body">
                                    {live.description}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default MainNews;