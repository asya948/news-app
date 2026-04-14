import React from 'react';

function Footer(props) {
    return (
        <footer className="footer">
            <div className="container-fluid px-lg-4 py-4">
                <div className="row g-4">
                    <div className="col-lg-4">
                        <h5 className="fw-bold text-white mb-3">NewsLine.am</h5>
                        <p className="mb-0">Օպերատիվ լրատվություն, տեսանյութեր, վերլուծություններ և հանրային կարևոր
                            թեմաներ մեկ հարթակում։</p>
                    </div>
                    <div className="col-lg-4">
                        <h6 className="text-white fw-bold mb-3">Բաժիններ</h6>
                        <div className="d-flex flex-column gap-2">
                            <a href="#">Քաղաքականություն</a>
                            <a href="#">Հասարակություն</a>
                            <a href="#">Միջազգային</a>
                            <a href="#">Տնտեսություն</a>
                        </div>
                    </div>
                    <div className="col-lg-4">
                        <h6 className="text-white fw-bold mb-3">Կապ</h6>
                        <p className="mb-1">Email: info@newsline.am</p>
                        <p className="mb-0">Հեռախոս: +374 00 00 00 00</p>
                    </div>
                </div>
            </div>
            <div className="footer-bottom py-3">
                <div className="container-fluid px-lg-4">© 2026 NewsLine.am — Բոլոր իրավունքները պաշտպանված են։
                </div>
            </div>
        </footer>
    );
}

export default Footer;