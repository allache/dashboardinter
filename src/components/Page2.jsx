import React from 'react';
import './DPage2.css';
import { VBPie } from './VBRoundChart';
import Graph from './VBarChart';    



function Page2() {
  return (
<>


    <div className="container">
      <div className="card"> <VBPie/> </div>
      <div className="card">   <VBPie/>  </div>
      <div className="card">  <Graph/>    </div>
      <div className="card">  <VBPie/>    </div>
      <div className="card"> <Graph/>    </div>
      <div className="card"> <VBPie/>    </div>
      <div className="card">Card 7</div>
      <div className="card">Card 8</div>
      <div className="card">Card 9</div>
      <div className="card">Card 10</div>
    </div></>
  );
}

export default Page2;