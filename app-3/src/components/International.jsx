import React from 'react';

function International(props) {
    return (
        <section>
            <h2 className="section-title">Միջազգային</h2>
            <div className="row g-4">
                <div className="col-sm-6 col-lg-3">
                    <article className="mini-card">
                        <img
                            src="https://images.unsplash.com/photo-1547981609-4b6bfe67ca0b?auto=format&fit=crop&w=900&q=80"
                            alt="world"/>
                        <h6><a href="#">Միջազգային ճգնաժամի թեման շարունակում է մնալ ուշադրության կենտրոնում</a>
                        </h6>
                        <div className="text-secondary small">14.03.2026 • 17:20</div>
                    </article>
                </div>
                <div className="col-sm-6 col-lg-3">
                    <article className="mini-card">
                        <img
                            src="https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=900&q=80"
                            alt="world"/>
                        <h6><a href="#">Արտասահմանյան մամուլը քննարկում է տարածաշրջանային նոր
                            հավասարակշռությունը</a></h6>
                        <div className="text-secondary small">14.03.2026 • 16:45</div>
                    </article>
                </div>
                <div className="col-sm-6 col-lg-3">
                    <article className="mini-card">
                        <img
                            src="https://images.unsplash.com/photo-1521295121783-8a321d551ad2?auto=format&fit=crop&w=900&q=80"
                            alt="world"/>
                        <h6><a href="#">Նոր ռազմական հայտարարությունները միջազգային արձագանք են ստացել</a></h6>
                        <div className="text-secondary small">14.03.2026 • 15:40</div>
                    </article>
                </div>
                <div className="col-sm-6 col-lg-3">
                    <article className="mini-card">
                        <img
                            src="https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=900&q=80"
                            alt="world"/>
                        <h6><a href="#">Քաղաքական վերլուծաբանները նշում են նոր դիվանագիտական շեշտադրումներ</a>
                        </h6>
                        <div className="text-secondary small">14.03.2026 • 13:05</div>
                    </article>
                </div>
            </div>
        </section>
    );
}

export default International;