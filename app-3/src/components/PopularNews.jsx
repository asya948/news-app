import React from 'react';

function PopularNews(props) {
    return (
        <section className="mb-5">
            <div className="row g-4">
                <div className="col-lg-9">
                    <h2 className="section-title">Ամենաընթերցվողը</h2>
                    <div className="row g-4">
                        <div className="col-md-4">
                            <article className="news-card h-100">
                                <img
                                    src="https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=900&q=80"
                                    alt="news"/>
                                <h5><a href="#">Նոր հանդիպում միջազգային գործընկերների հետ․ ինչ հարցեր են
                                    քննարկվել</a></h5>
                                <div className="text-secondary small mb-2">16.03.2026 • 09:05</div>
                                <p>Պաշտոնական աղբյուրների փոխանցմամբ՝ օրակարգում եղել են անվտանգային, տնտեսական
                                    և ենթակառուցվածքային թեմաներ։</p>
                            </article>
                        </div>
                        <div className="col-md-4">
                            <article className="news-card h-100">
                                <img
                                    src="https://images.unsplash.com/photo-1516321497487-e288fb19713f?auto=format&fit=crop&w=900&q=80"
                                    alt="news"/>
                                <h5><a href="#">Տեխնոլոգիական ոլորտում ներդրումների աճ․ տեղական շուկան
                                    ակտիվանում է</a></h5>
                                <div className="text-secondary small mb-2">16.03.2026 • 08:41</div>
                                <p>Փորձագետները նկատում են, որ վերջին ամիսներին AI, կրթական պլատֆորմներն ու
                                    ավտոմատացումը դարձել են գլխավոր ուղղություններ։</p>
                            </article>
                        </div>
                        <div className="col-md-4">
                            <article className="news-card h-100">
                                <img
                                    src="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=900&q=80"
                                    alt="news"/>
                                <h5><a href="#">Հասարակության արձագանքը սոցիալական թեմաների շուրջ շարունակում է
                                    աճել</a></h5>
                                <div className="text-secondary small mb-2">16.03.2026 • 08:13</div>
                                <p>Քննարկումները տեղափոխվել են նաև թվային հարթակներ, որտեղ ակտիվորեն
                                    բարձրաձայնվում են տեղական խնդիրները։</p>
                            </article>
                        </div>
                    </div>
                </div>
                <div className="col-lg-3">
                    <aside className="sidebar-box">
                        <div className="sidebar-header">Լրահոս</div>
                        <div className="sidebar-list">
                            <a href="#" className="sidebar-list-item">
                                <img
                                    src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=400&q=80"
                                    alt="thumb"/>
                                <div>
                                    <h6>Թարմացում․ կառավարության նիստից կարևոր մանրամասներ</h6>
                                    <div className="meta">09:42</div>
                                </div>
                            </a>
                            <a href="#" className="sidebar-list-item">
                                <img
                                    src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=400&q=80"
                                    alt="thumb"/>
                                <div>
                                    <h6>Քաղաքային ենթակառուցվածքների խնդիրը նոր քննարկման փուլում է</h6>
                                    <div className="meta">09:20</div>
                                </div>
                            </a>
                            <a href="#" className="sidebar-list-item">
                                <img
                                    src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=400&q=80"
                                    alt="thumb"/>
                                <div>
                                    <h6>Միջազգային մամուլն անդրադարձել է տարածաշրջանային լարվածությանը</h6>
                                    <div className="meta">08:57</div>
                                </div>
                            </a>
                            <a href="#" className="sidebar-list-item">
                                <img
                                    src="https://images.unsplash.com/photo-1515169067868-5387ec356754?auto=format&fit=crop&w=400&q=80"
                                    alt="thumb"/>
                                <div>
                                    <h6>Տնտեսության թեմայով նոր տվյալներ են հրապարակվել</h6>
                                    <div className="meta">08:30</div>
                                </div>
                            </a>
                        </div>
                    </aside>
                </div>
            </div>
        </section>
    );
}

export default PopularNews;