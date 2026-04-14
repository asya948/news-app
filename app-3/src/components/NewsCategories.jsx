import React from 'react';

function NewsCategories(props) {
    return (
        <section className="mb-5">
            <div className="row g-4">
                <div className="col-lg-3">
                    <h2 className="section-title">Մարզեր</h2>
                    <div className="row g-4">
                        <div className="col-12">
                            <article className="mini-card">
                                <img
                                    src="https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?auto=format&fit=crop&w=900&q=80"
                                    alt="regions"/>
                                <h6><a href="#">Մարզային համայնքներում աղբահանության խնդիրը դեռ լուծված չէ</a>
                                </h6>
                                <div className="text-secondary small mb-2">15.03.2026 • 18:20</div>
                                <p>Բնակիչները պահանջում են համակարգված մոտեցում և պարբերական սպասարկում։</p>
                            </article>
                        </div>
                        <div className="col-12">
                            <article className="mini-card">
                                <img
                                    src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=80"
                                    alt="regions"/>
                                <h6><a href="#">Սոցիալական հարցերը սահմանամերձ բնակավայրերում շարունակում են
                                    սրվել</a></h6>
                                <div className="text-secondary small mb-2">15.03.2026 • 16:05</div>
                            </article>
                        </div>
                    </div>
                </div>
                <div className="col-lg-6">
                    <h2 className="section-title">Հարցազրույց</h2>
                    <div className="row g-4">
                        <div className="col-md-6">
                            <article className="mini-card">
                                <img
                                    src="https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=900&q=80"
                                    alt="interview"/>
                                <h6><a href="#">Փորձագետը խոսում է տնտեսության վերականգնման նոր սցենարների
                                    մասին</a></h6>
                                <div className="text-secondary small mb-2">15.03.2026 • 15:10</div>
                                <p>Նա ընդգծել է, որ ներդրումային միջավայրը կարող է զգալիորեն փոխվել առաջիկա
                                    ամիսներին։</p>
                            </article>
                        </div>
                        <div className="col-md-6">
                            <article className="mini-card">
                                <img
                                    src="https://images.unsplash.com/photo-1497366412874-3415097a27e7?auto=format&fit=crop&w=900&q=80"
                                    alt="interview"/>
                                <h6><a href="#">Մեդիա փորձագետը՝ լրատվամիջոցի պատասխանատվության և արագության
                                    մասին</a></h6>
                                <div className="text-secondary small mb-2">15.03.2026 • 14:22</div>
                                <p>Ըստ նրա՝ վստահելի լրատվամիջոցը պետք է համադրի արագությունը և փաստերի
                                    ստուգումը։</p>
                            </article>
                        </div>
                        <div className="col-md-6">
                            <article className="mini-card">
                                <img
                                    src="https://images.unsplash.com/photo-1545239351-1141bd82e8a6?auto=format&fit=crop&w=900&q=80"
                                    alt="interview"/>
                                <h6><a href="#">Քաղաքագետ․ տարածաշրջանում զարգացումները մտնում են նոր փուլ</a>
                                </h6>
                                <div className="text-secondary small mb-2">15.03.2026 • 13:32</div>
                            </article>
                        </div>
                        <div className="col-md-6">
                            <article className="mini-card">
                                <img
                                    src="https://images.unsplash.com/photo-1516321165247-4aa89a48be28?auto=format&fit=crop&w=900&q=80"
                                    alt="interview"/>
                                <h6><a href="#">Տվյալների լրագրությունը դառնում է ավելի պահանջված տեղական
                                    մեդիայում</a></h6>
                                <div className="text-secondary small mb-2">15.03.2026 • 12:48</div>
                            </article>
                        </div>
                    </div>
                </div>
                <div className="col-lg-3">
                    <aside className="sidebar-box">
                        <div className="sidebar-header">Քվեարկություն</div>
                        <div className="p-3">
                            <p className="fw-semibold mb-3">Ո՞ր բաժինն եք ամենաշատը կարդում մեր կայքում։</p>
                            <div className="form-check mb-2">
                                <input className="form-check-input" type="radio" name="poll" id="poll1"/>
                                <label className="form-check-label" htmlFor="poll1">Քաղաքականություն</label>
                            </div>
                            <div className="form-check mb-2">
                                <input className="form-check-input" type="radio" name="poll" id="poll2"/>
                                <label className="form-check-label" htmlFor="poll2">Հասարակություն</label>
                            </div>
                            <div className="form-check mb-2">
                                <input className="form-check-input" type="radio" name="poll" id="poll3"/>
                                <label className="form-check-label" htmlFor="poll3">Միջազգային</label>
                            </div>
                            <div className="form-check mb-3">
                                <input className="form-check-input" type="radio" name="poll" id="poll4"/>
                                <label className="form-check-label" htmlFor="poll4">Տնտեսություն</label>
                            </div>
                            <button className="btn btn-danger w-100">Քվեարկել</button>
                        </div>
                    </aside>
                </div>
            </div>
        </section>
    );
}

export default NewsCategories;