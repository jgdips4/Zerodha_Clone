import React from "react";

function Team() {
  return (
    <div className="container">
      <h2 className="text-center text-muted">People</h2>
      <div className="row">
        <div className="col-4">
          <img style={{borderRadius:'50%', width:"90%"}} src="media/hero.jpeg" alt="Jagdeep Singh" />
          <h5 className="text-center text-muted" >Njdeep</h5>
        </div>
        <div className="col-8">
         <p className="fs-6"> Nithin bootstrapped and founded Zerodha in 2010 to overcome the
          hurdles he faced during his decade long stint as a trader. Today,
          Zerodha has changed the landscape of the Indian broking industry.</p>
          
         <p className="fs-6">He is a member of the SEBI Secondary Market Advisory Committee (SMAC) and
          the Market Data Advisory Committee (MDAC). </p> 
          
          <p className="fs-6">Playing basketball is his zen. </p>
          
          <p className="fs-6">Connect on Homepage / TradingQnA / Twitter</p>
        </div>
      </div>
    </div>
  );
}

export default Team;
