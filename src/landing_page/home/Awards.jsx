import React from 'react';

function Awards() {
    return ( 
    <div className="container p-1 mx-5 mt-5">
        <div className="row  text-centre ">
            <div className="col-6 p-4">
                <img src="/media/largestBroker.svg" alt="largest broker"  style={{width: "98%"}}/>
            </div>
            <div className='col-1'></div>
            <div className="col-5 p-6">
                <h3>Largest stock broker in India</h3>
                <p className='mb-5'>million Zerodha clients contribute to over 15% of all retail volumes in India daily by trading and investing in :</p>
                <div className="row">
                    <div className="col-6 p-1">
                        <ul>
                    <li><p>Futures and Options</p></li>
                    <li><p>Stocks & IPOs</p></li>
                    <li><p>Commodity derivatives</p></li>
                    </ul>
                    </div>
                    <div className="col-6 p-2">
                    <ul>
                    <li><p>Direct mutual funds</p></li>
                    <li><p>Currency derivatives</p></li>
                    <li><p>Bonds and Govt Assets</p></li>
                    </ul>
                    </div>
                </div>
                <img src="media/pressLogos.png" alt="pressLogos" style={{width :"90%"}}/>
            </div>
        </div>
    </div>
    );
}

export default Awards;