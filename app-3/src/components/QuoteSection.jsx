import React from 'react';

function QuoteSection(props) {
    return (
        <section className="mb-5">
            <h2 className="section-title">Օրվա խոսքը</h2>
            <div className="row g-4">
                <div className="col-lg-4">
                    <div className="quote-card">
                        <p>Լավ լրագրությունը ոչ միայն արագություն է, այլ նաև պատասխանատվություն՝ չկորցնելու
                            փաստի արժեքը։</p>
                        <div className="author-box">
                            <img
                                src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80"
                                alt="author"/>
                            <div>
                                <h6>Արմեն Ա.</h6>
                                <small>Մեդիա փորձագետ</small>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="col-lg-4">
                    <div className="quote-card">
                        <p>Հանրային վստահությունը լրատվամիջոցը ձեռք է բերում տարիներով, բայց կարող է կորցնել մեկ
                            սխալ հրապարակմամբ։</p>
                        <div className="author-box">
                            <img
                                src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80"
                                alt="author"/>
                            <div>
                                <h6>Լուսինե Մ.</h6>
                                <small>Լրագրող</small>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="col-lg-4">
                    <div className="quote-card">
                        <p>Թվային մեդիան հաղթում է այն ժամանակ, երբ հարմար է, արագ և միաժամանակ վստահելի
                            ընթերցողի համար։</p>
                        <div className="author-box">
                            <img
                                src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=200&q=80"
                                alt="author"/>
                            <div>
                                <h6>Գարիկ Ս.</h6>
                                <small>Վերլուծաբան</small>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default QuoteSection;