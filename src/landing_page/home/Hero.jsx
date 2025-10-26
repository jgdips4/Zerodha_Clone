import React from 'react';

function Hero() {
    return ( 
        <div className='container p-1 mb-5'>
            <div className="row text-center">
            <img src="media/homeHero.png" alt="homeHero" className='mb-5'/>
            <h1 className='mt-5'>Invest in everything</h1>
            <p>Online platform to invest in stocks, derivatives, mutual funds, and more</p>
            <button className='btn btn-primary fs-5' style={{width : "25%", margin:"auto"}}>Signup Now</button>
            </div>
        </div>
     );
}

export default Hero;