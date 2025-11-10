import React, { useState } from "react";
import Navbar from "./Navbar";
import Fanta1 from "../assets/fanta1.png";
import Fanta2 from "../assets/fanta2.png";
import Fanta3 from "../assets/fanta3.png";
import { easeInOut, motion } from "motion/react";
import { data } from "react-router";
import { FaWhatsapp } from "react-icons/fa";
import { AnimatePresence, usePresenceData } from "motion/react"
import { delay } from "motion";

const slideRight = (delay, easeInOut) => {
  return{
    hidden: {
      opacity: 0,
      x: 100   
    },
    show: {
      opacity: 1,
      x: 0,    
      transition: {
          duration: 0.5,
          delay: delay,
          ease: easeInOut
      },
    },
    exit: {
      opacity: 0,
      x: -50,
        transition: {
          duration: 0.2,
          delay: delay,
          ease: easeInOut
      },
    }
  }
}

const heroData = [
  {
    id: [0],
    modal: "Orange",
    imgname: Fanta1,
    title: "Orange Fanta",
    desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Recusandae iusto minima ad ut id eos iusto minima ad ut id eos ad ut id eos",
    price: "$100",
    newprice: "$80",
    bgcolor: "#ff6b10",
  },
  {
    id: [1],
    modal: "Zero",
    imgname: Fanta2,
    title: "Cola Zero",
    desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Recusandae iusto minima ad ut id eos iusto minima ad ut id eos ad ut id eos",
    price: "$100",
    newprice: "$80",
    bgcolor: "#9f9f9f",
  },
  {
    id: [2],
    modal: "Cola",
    imgname: Fanta3,
    title: "Coca Cola",
    desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Recusandae iusto minima ad ut id eos iusto minima ad ut id eos ad ut id eos",
    price: "$100",
    newprice: "$80",
    bgcolor: "#af2326",
  },
];

const Hero = () => {
  const [activeData, setActiveData] = useState(heroData[0]);

  const handleData = (Data) => {
    setActiveData(Data);
  };

  return (
    <>
      <motion.div
        initial={{backgroundColor: activeData.bgcolor}}
        animate={{backgroundColor: activeData.bgcolor}}
        transition={{delay: 0.2, duration: 0.4, ease: easeInOut}}
      >
        {/* Navbar Component */}
        <Navbar />
        {/* Slider Info */}
        <div className="grid grid-cols-1 md:grid-cols-2 max-w-7xl px-2.5 md:px-5 py-20 m-auto space-x-0 md:space-x-28 overflow-x-hidden overflow-y-visible">
          <div>
            <div className="flex flex-col w-auto h-auto gap-5 justify-center shrink-0">
            <AnimatePresence mode="wait">
              <motion.h2 
                key={activeData.id}
                variants={slideRight(0.2)}
                initial="hidden"
                animate="show"
                exit="exit"
                className="secondary-font-family font-bold text-7xl text-white text-shadow">
                {activeData.title}
              </motion.h2>    
            </AnimatePresence>
            <AnimatePresence mode="wait">
              <motion.p 
                key={activeData.id}
                variants={slideRight(0.4)}
                initial="hidden"
                animate="show"
                exit="exit"
                className="primary-font-family font-normal text-[18px] text-white">
                {activeData.desc}
              </motion.p>
            </AnimatePresence>
            <AnimatePresence mode="wait">
              <motion.button 
                key={activeData.id}
                initial={{ opacity: 0, x: 100 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: 0, ease: "easeInOut" }}
                exit={{
                  opacity: 0,
                  x: -100,

                  transition: {
                    duration: 0.4,
                  },
                }}
                className="bg-white px-5.5 py-2 text-[16px] text-black rounded-full primary-font-family cursor-pointer hover:bg-black hover:text-white transition-all duration-300 max-w-[120px] font-medium">
                Buy Now
              </motion.button>
            </AnimatePresence>
            </div>
            {/* Text Separator */}     
              <motion.div 
                initial={{opacity: 0}}
                animate={{opacity: 1}}
                transition={{duration: 0.8, delay:0.2, ease: "easeInOut"}}
                className="flex flex-row justify-between items-center w-auto h-auto shrink-0 mt-5">
                <div className="w-[100px] h-[1px] bg-white"></div>
                <p className="text-xl text-white uppercase font-semibold tracking-wide">Top Recommendation</p>
                <div className="w-[100px] h-[1px] bg-white"></div>
              </motion.div>
            {/* Slider Images */}   
              <motion.div 
                initial={{opacity: 0, x: 100}}
                animate={{opacity: 1, x: 0}}
                transition={{duration: 0.8, delay:0.2, ease: "easeInOut"}}
                className="grid grid-flow-col grid-cols-3 space-x-2 w-auto mt-8">
                {heroData.map((data, index)=>{
                  return <div onClick={()=>setActiveData(data)} className="flex justify-center flex-col gap-1.5 items-center cursor-pointer hover:scale-105 transition-all duration-300" key={index}>
                    <div className="flex justify-center">
                      <img className={`w-[80px] h-auto img-shadow ${activeData.imgname==data.imgname? "opacity-100 scale-105":"opacity-50 scale-100"}`} src={data.imgname} alt={data.title}/>
                    </div>
                    <div className="flex justify-center flex-wrap flex-col w-full gap-0.5 items-center text-center mt-2">
                      <span className="text-[18px] text-white font-semibold opacity-50 line-through">{data.newprice}</span>
                      <span className="text-[20px] text-white font-semibold">{data.price}</span>
                    </div>
                  </div>
                  })}
              </motion.div>   
          </div>
          <div className="order-1 md:order-2 relative">
            {/* Slider Main Image */}
            <AnimatePresence mode="wait">
              <motion.div 
                key={activeData.id}
                initial={{ opacity: 0, x: 100 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: 0, ease: "easeInOut" }}
                exit={{
                  opacity: 0,
                  x: -100,

                  transition: {
                    duration: 0.4,
                  },
                }}
                className="flex flex-row justify-center w-auto relative z-10">
                  <img className="w-[350px] h-auto img-shadow" src={activeData.imgname} alt={activeData.title}/>
              </motion.div>
            </AnimatePresence>    
            {/* Brand Name */}
            <AnimatePresence mode="wait">
              <motion.div 
                key={activeData.id}
                initial={{ opacity: 0}}
                animate={{ opacity: 1}}
                transition={{ duration: 0.4, delay: 0, ease: "easeInOut" }}
                exit={{
                  opacity: 0,
                  
                  transition: {
                    duration: 0.4,
                  },
                }}
                className="text-[220px] scale-105 font-black text-white/10 tracking-wide absolute left-1/2 right-auto -translate-x-1/2 -top-[170px] pr-[170px]">
                <div>
                  {activeData.modal}
                </div>
              </motion.div>
            </AnimatePresence>
            {/* Whatsapp Image */}
            <div className="flex justify-end justify-items-end flex-row fixed cursor-pointer hover:opacity-70 hover:rotate-360 transition-all duration-300 top-auto bottom-5 left-auto right-5">
              <FaWhatsapp className="size-9 text-white " />
            </div>
          </div> 
        </div>
      </motion.div>
    </>
  );
};

export default Hero;
