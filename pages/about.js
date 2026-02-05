import React from 'react';
import MainContainer from "../components/MainContainer";

const About = () => {
    return (
        // <div className="grid grid-flow-col grid-rows-3 gap-4">
        //     <div className="bg-blue-500 row-span-3 ...">01</div>
        //     <div className="bg-cyan-500 col-span-2 ...">02</div>
        //     <div className="bg-cyan-500 col-span-2 row-span-2 ...">03</div>
        // </div>
       <MainContainer>
           <div className="flex flex-row">
               <div className="bg-blue-500 basis-3xs">01</div>
               <div className="bg-cyan-500 basis-2xs">02</div>
               <div className="bg-red-500 basis-xs">03</div>
               <div className="bg-yellow-500 basis-sm">04</div>
           </div>
       </MainContainer>
    );
};

export default About;
