import React from 'react';
import pic1 from '../../assets/mark-1.png';
import pic2 from '../../assets/mark-2.png';
import pic3 from '../../assets/mark-3.png';
import pic4 from '../../assets/mark-4.png';
import pic5 from '../../assets/mark-5.png';
import pic6 from '../../assets/mark-6.png';
import pic7 from '../../assets/mark-7.jpg';
import pic8 from '../../assets/mark-8.png';
import pic9 from '../../assets/mark-9.jpg';
// import pic1 from '../../assets/mark-1.png';

const pics = [pic1, pic2, pic3, pic4, pic5, pic6, pic7, pic8, pic9];

const Organization = () => {
    return (
        <div className='max-w-[91.66%] mx-auto' >
            <h1 className='text-3xl md:text-4xl lg:text-5xl heading-font mt-15 mb-10 font-bold text-center'>Our Organizations</h1>
            <marquee behavior="scroll" direction="left" scrollamount="5">
                {
                    pics.concat(pics).map((pic, index) =>(
                        <img 
                            key={index}
                            src={pic} 
                            className="h-20 sm:h-24 md:h-28 lg:h-32 mx-4 inline-block"
                            />
                    ))
                }
            </marquee>

        </div>
    );
};

export default Organization;