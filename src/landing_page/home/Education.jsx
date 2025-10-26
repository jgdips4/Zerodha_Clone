import React from 'react';

function Education() {
    return ( 
        <div className="container mt-5">
            <div className="row">
                <div className="col-5 mx-0 p-5">
                    <img style={{width:"99%"}}src="media/education.svg" alt="education" />
                </div>
                <div className="col-1"></div>
                <div className="col-6  p-5">
                    <h2 className='fs-2' >Free and open market education</h2>
                    <p className='text-muted' >Varsity, the largest online stock market education book in the world covering everything from the basics to advanced trading.
                    </p>
                    <a style={{textDecoration:"none"}} className='p-2' href=''>Varsity <i className="fa-solid fa-arrow-right"></i></a>
                    <p className='text-muted' >TradingQ&A, the most active trading and investment community in India for all your market related queries.
                    </p>
                    <a style={{textDecoration:"none"}} className='p-2' href=''>TradingQ&A<i className="fa-solid fa-arrow-right"></i></a>
                </div>
            </div>
        </div>
     );
}

export default Education;