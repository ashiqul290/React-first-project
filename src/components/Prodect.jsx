import React from "react";
import { DressCard, ElectricDtails,Jewelleris } from "./DressCard";

const Prodect = () => {
  let prodects = [
    {
      DressName: "Man Arab Dress",
      price: "Price $40",
      delPrice: "$50",
      imgSrc: "src/assets/Arab Dress Thobe hmmm Saudi.jpg",
      btnBay: "Buy Now",
      btnMore: "See More",
    },
    {
      DressName: "Light Dance Dress",
      price: "Price $30 ",
      delPrice: "$40",
      imgSrc: "src/assets/light-blue-hanfu-dance-dress-9.webp",
      btnBay: "Buy Now",
      btnMore: "See More",
    },
    {
      DressName: "female Dress",
      price: "Price $60 ",
      delPrice: "$70",
      imgSrc: "src/assets/bagraoundf.avif",
      btnBay: "Buy Now",
      btnMore: "See More",
    },
    {
      DressName: "Hijab Women's Dress",
      price: "Price $25 ",
      delPrice: "$30",
      imgSrc: "src/assets/Hijab Women's Dress Collection in Bangladesh.webp",
      btnBay: "Buy Now",
      btnMore: "See More",
    },
    {
      DressName: "SpArK Mens Dress",
      price: "Price $50 ",
      delPrice: "$60",
      imgSrc: "src/assets/SpArK Mens wear Collectionimages.jpeg",
      btnBay: "Buy Now",
      btnMore: "See More",
    },
    {
      DressName: "Wedding Dress",
      price: "Price $35 ",
      delPrice: "$45",
      imgSrc:
        "src/assets/Wedding Dress for Men - Shop for Wedding Dress for Men Online – MILLIONAIRE FASHIONS PRIVATE.webp",
      btnBay: "Buy Now",
      btnMore: "See More",
    },
    {
      DressName: "Arab Hijab Dress",
      price: "Price $20 ",
      delPrice: "$25",
      imgSrc: "src/assets/Hijab2images.jpeg",
      btnBay: "Buy Now",
      btnMore: "See More",
    },
    {
      DressName: "Dynasty Fairy Dress",
      price: "Price $55 ",
      delPrice: "$65",
      imgSrc:
        "src/assets/Improved Hanfu Dance Fashion Clothes Blue White Pink Ming Dynasty Fairy Dress Gi.jpg",
      btnBay: "Buy Now",
      btnMore: "See More",
    },
  ];
  return (
    <>
      {prodects.map((item) => {
        return <DressCard Details={item} />;
      })}
    </>
  );
};

const Electronic = () => {
  let Electric = [
    {
      phoneName: "I-Phone 16Pro",
      price: "Price $1200",
      delPrice: "$1500",
      imgSrc:
        "src/assets/Apple-iPhone-16-Pro-hero-240909-lp.jpg.news_app_ed.jpg",
      btnBay: "Buy Now",
      btnMore: "See More",
    },
    {
      phoneName: "Camera",
      price: "Price  $600 ",
      delPrice: "$700",
      imgSrc: "src/assets/Camera Zoom Optical Telescope Lens.webp",
      btnBay: "Buy Now",
      btnMore: "See More",
    },
    {
      phoneName: "Monitor",
      price: "Price $150 ",
      delPrice: "$170",
      imgSrc:
        "src/assets/Samsung 22 inches, 1920 x 1080 Pixels, 55.88 cm Bezel Less, Flat, Flicker Free LED Monitor (LS22A330NHWXXL, Black).jpg",
      btnBay: "Buy Now",
      btnMore: "See More",
    },
    {
      phoneName: "Smart LED TV",
      price: "Price $200 ",
      delPrice: "$220",
      imgSrc: "src/assets/Xiaomi-MI-A2-43-inch-Smart-LED-TV.jpg",
      btnBay: "Buy Now",
      btnMore: "See More",
    },
    {
      phoneName: "Full Computer",
      price: "Price $800 ",
      delPrice: "$860",
      imgSrc:
        "src/assets/Intel Core i7 RAM 16GB, SSD 256GB, Monitor 19 Inch, Graphics 4GB (Internal + External), Gaming PC 64 Bit New Full Set Desktop Computer.jpg",

      btnBay: "Buy Now",
      btnMore: "See More",
    },
    {
      phoneName: "IPhone 16 Pro",
      price: "Price $1100 ",
      delPrice: "$1300",
      imgSrc:
        "src/assets/Apple-iPhone-16-Pro-hero-240909-lp.jpg.news_app_ed.jpg",

      btnBay: "Buy Now",
      btnMore: "See More",
    },
    {
      phoneName: "apple-laptops",
      price: "Price $1200 ",
      delPrice: "$1300",
      imgSrc: "src/assets/best-apple-laptops-20241009-medium.jpg",

      btnBay: "Buy Now",
      btnMore: "See More",
    },
    {
      phoneName: "IPhone 16 Pro",
      price: "Price $1550 ",
      delPrice: "$1600",
      imgSrc:
        "src/assets/Apple-iPhone-16-Pro-hero-240909-lp.jpg.news_app_ed.jpg",
      btnBay: "Buy Now",
      btnMore: "See More",
    },
  ];
  return (
    <>
      {Electric.map((item) => {
        return <ElectricDtails Detail={item} />;
      })}
    </>
  );
};
const Jewellery = () => {
  let Jewell = [
    {
      Name: "Jewellery Showroom",
      price: "Price $1000",
      delPrice: "$1100",
      imgSrc:
        "src/assets/Gold – Best Jewellery Showroom In Agra.png",
      btnBay: "Buy Now",
      btnMore: "See More",
    },
    {
      Name: "Gold nupur",
      price: "Price  $400 ",
      delPrice: "$500",
      imgSrc: "src/assets/Gold nupur design new arrivals.jpg",
      btnBay: "Buy Now",
      btnMore: "See More",
    },
    {
      Name: "Alankar Jewellers",
      price: "Price $600 ",
      delPrice: "$670",
      imgSrc:
        "src/assets/New Alankar Jewellers and Sarees.jpeg",
      btnBay: "Buy Now",
      btnMore: "See More",
    },
    {
      Name: "Elegant look",
      price: "Price $200 ",
      delPrice: "$220",
      imgSrc: "src/assets/elegant-look-ladies-designer-gold-earring-577.jpg",
      btnBay: "Buy Now",
      btnMore: "See More",
    },
    {
      Name: "Alankar Jewellers",
      price: "Price $800 ",
      delPrice: "$860",
      imgSrc:
        "src/assets/New Alankar Jewellers and Sarees.jpeg",

      btnBay: "Buy Now",
      btnMore: "See More",
    },
    {
      Name: "Best Jewellery",
      price: "Price $1100 ",
      delPrice: "$1300",
      imgSrc:
        "src/assets/elegant-look-ladies-designer-gold-earring-577.jpg",

      btnBay: "Buy Now",
      btnMore: "See More",
    },
    {
      Name: "Elegant look",
      price: "Price $1200 ",
      delPrice: "$1300",
      imgSrc: "src/assets/Gold – Best Jewellery Showroom In Agra.png",

      btnBay: "Buy Now",
      btnMore: "See More",
    },
    {
      Name: "Alankar Jewellers",
      price: "Price $1550 ",
      delPrice: "$1600",
      imgSrc:
        "src/assets/New Alankar Jewellers and Sarees.jpeg",
      btnBay: "Buy Now",
      btnMore: "See More",
    },
  ];
  return (
    <>
      {Jewell.map((item) => {
        return <Jewelleris Calection={item} />;
      })}
    </>
  );
};

export { Prodect, Electronic,Jewellery };
