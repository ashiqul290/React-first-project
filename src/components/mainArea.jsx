import React from "react";
import BannarArea from "./bannar-area";
import {Prodect, Electronic,Jewellery} from "./Prodect";
import Footer from "./footer";
const MainArea = () => {
  return (
    <>
    <BannarArea />
    <div class="main-area">
          <h2>Man & Woman Fashion</h2> 
    
        <div className="conten-area">
   
            <Prodect />   
             
          </div>
        </div>

    <div class="main-area">
          <h2>Electronic</h2> 
    
        <div className="conten-area">
   
            <Electronic />   
             
          </div>
        </div>
    <div class="main-area">
          <h2>Jewellery Accessories</h2> 
    
        <div className="conten-area">
   
            <Jewellery />   
             
          </div>
        </div>


    <div className="box">
  <div className="loding"></div>
</div>

<Footer />


    </>
  );
};

export default MainArea;
