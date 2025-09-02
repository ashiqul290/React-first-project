import React from 'react'

const DressCard = ({Details}) => {

  return (
    <>
     <div className="content-box">
              <h3>{Details.DressName}</h3>
              <p>
               {Details.price} <sub>{Details.delPrice}</sub>
              </p>
              <img src={Details.imgSrc} alt="Arab Dress" />

              <div className="footer">
                <button className="buy">
                  <a href=""> {Details.btnBay}</a>
                </button>
                <button className="see">
                  <a href="" class="">
                    {Details.btnMore}
                  </a>
                </button>
              </div>
            </div>   
    </>

 )
}


const ElectricDtails = ({Detail}) => {

  return (
    <>
     <div className="content-box">
              <h3>{Detail.phoneName}</h3>
              <p>
               {Detail.price} <sub>{Detail.delPrice}</sub>
              </p>
              <img src={Detail.imgSrc} alt="Arab Dress" />

              <div className="footer">
                <button className="buy">
                  <a href=""> {Detail.btnBay}</a>
                </button>
                <button className="see">
                  <a href="" class="">
                    {Detail.btnMore}
                  </a>
                </button>
              </div>
            </div>   
    </>

 )
}
const Jewelleris = ({Calection}) => {

  return (
    <>
     <div className="content-box">
              <h3>{Calection.Name}</h3>
              <p>
               {Calection.price} <sub>{Calection.delPrice}</sub>
              </p>
              <img src={Calection.imgSrc} alt="Arab Dress" />

              <div className="footer">
                <button className="buy">
                  <a href=""> {Calection.btnBay}</a>
                </button>
                <button className="see">
                  <a href="" class="">
                    {Calection.btnMore}
                  </a>
                </button>
              </div>
            </div>   
    </>

 )
}


export  {DressCard , ElectricDtails,Jewelleris };