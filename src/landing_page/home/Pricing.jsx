import React from 'react';

function Pricing() {
    return ( 
        <div className="container mt-5 mb-5">
            <div className="row">
                <div className="col-4">
                    <h2 className='fs-2' >Unbeatable pricing</h2>
                    <p className='text-muted' >We pioneered the concept of discount broking and price transparency in India. Flat fees and no hidden charges.
                    </p>
                    <a style={{textDecoration:"none"}} className='p-2' href=''>See pricing <i className="fa-solid fa-arrow-right"></i></a>
                </div>
                <div className="col-1"></div>
                <div className="col-7">
                   <div className="row">
                    <div className="col-4">
                        <span><img style={{width:"99%"}} src="media/pricing-eq.svg" alt="pricing-eq" /></span>
                        <p className="m-0 p-0 text-start" style={{fontSize:'12px', whiteSpace:"nowrap"}} > Free account opening</p>
                    </div>
                    <div className="col-4">
                        <span><img style={{width:"99%"}} src="media/pricing-eq.svg" alt="pricing-eq" /></span>
                        <p className="m-0 p-0" style={{fontSize:'12px',whiteSpace:"nowrap"}}> Free equity delivery <br></br>and direct mutual funds</p>
                    </div>
                    <div className="col-4">
                        <span><img style={{width:"99%"}} src="media/other-trades.svg" alt="pricing-eq" /></span>
                        <p className="m-0 p-0" style={{fontSize:'12px', whiteSpace:"nowrap"}}>Intraday and F&O</p>
                    </div>
                   </div>
                </div>
            </div>
        </div>
     );
}

export default Pricing;