import React from 'react';

function Video(props) {
    return (
        <section className="mb-5">
            <div className="row g-4">
                <div className="col-lg-3">
                    <aside className="sidebar-box h-100">
                        <div className="sidebar-header">Տեսանյութեր</div>
                        <div className="sidebar-list">
                            <a href="#" className="sidebar-list-item">
                                <img
                                    src="https://images.unsplash.com/photo-1495020689067-958852a7765e?auto=format&fit=crop&w=400&q=80"
                                    alt="video"/>
                                <div>
                                    <h6>Տաղավարում քննարկվել են օրվա գլխավոր թեմաները</h6>
                                    <div className="meta">14:30</div>
                                </div>
                            </a>
                            <a href="#" className="sidebar-list-item">
                                <img
                                    src="https://images.unsplash.com/photo-1516321497487-e288fb19713f?auto=format&fit=crop&w=400&q=80"
                                    alt="video"/>
                                <div>
                                    <h6>Հատուկ ռեպորտաժ՝ մարզերից և համայնքներից</h6>
                                    <div className="meta">13:05</div>
                                </div>
                            </a>
                            <a href="#" className="sidebar-list-item">
                                <img
                                    src="https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?auto=format&fit=crop&w=400&q=80"
                                    alt="video"/>
                                <div>
                                    <h6>Մեդիայի դերը ճգնաժամային իրավիճակներում</h6>
                                    <div className="meta">11:55</div>
                                </div>
                            </a>
                        </div>
                    </aside>
                </div>
                <div className="col-lg-9">
                    <h2 className="section-title">Տեսանյութ</h2>
                    <div className="video-cover">
                        <img
                            src="https://images.unsplash.com/photo-1495020689067-958852a7765e?auto=format&fit=crop&w=1400&q=80"
                            alt="video cover"/>
                        <div className="play-btn"><span>▶</span></div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Video;