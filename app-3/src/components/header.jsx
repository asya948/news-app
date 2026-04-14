import React from 'react';
import {newsData} from "../server";

function Header(props) {
    const {nav, site,topNews}=newsData
    return (
        <header>
            <div className="topbar py-3">
                <div className="container-fluid px-lg-4">
                    <div className="row align-items-center g-3">
                        <div className="col-lg-2 col-md-12">
                            <div className="logo-box">{site.name}</div>
                            <div className="date-text mt-1">{site.date} | {site.slogan}</div>
                        </div>
                        <div className="col-lg-10">
                            <div className="row g-3">

                                {
                                  topNews.map(res=>( <div className="col-md-4" key={res.id}>
                                      <a href="#" className="top-news-item d-flex gap-3 align-items-start">
                                          <img
                                              src={res.image}
                                              alt="news"/>
                                          <div>
                                              <div className="fw-bold small mb-1">
                                                  {res.title}
                                              </div>
                                              <div className="text-secondary small">
                                                  {res.description}
                                              </div>
                                          </div>
                                      </a>
                                  </div>))

                                }
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <nav className="navbar navbar-expand-lg navbar-dark main-nav py-0">
                <div className="container-fluid px-lg-4">
                    <button className="navbar-toggler my-2" type="button" data-bs-toggle="collapse"
                            data-bs-target="#mainNav">
                        <span className="navbar-toggler-icon"></span>
                    </button>
                    <div className="collapse navbar-collapse" id="mainNav">
                        <ul className="navbar-nav me-auto">
                            {
                                nav.map((res,index) => (
                                    <li className="nav-item" key={index}>
                                        <a className="nav-link " href={res}></a>
                                    </li>
                                ))
                            }



                        </ul>
                        <form className="d-flex py-2 py-lg-0">
                            <input className="search-input" type="search" placeholder={site.searchPlaceholder} />
                        </form>
                    </div>
                </div>
            </nav>
        </header>
    );
}

export default Header;