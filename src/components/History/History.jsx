import React from 'react';
import CountUp from 'react-countup';
import { FaKitMedical, FaUserDoctor } from 'react-icons/fa6';
import { GrUserWorker } from 'react-icons/gr';
import { MdRateReview } from 'react-icons/md';

const History = () => {
    return (
        <div className='w-11/12 mx-auto base-font'>
            <h3 className='text-5xl text-center font-bold mb-5 text-[#0F0F0F] mt-20 heading-font'>We Provide Best Services</h3>
            <p className='text-[#0F0F0F] w-4/5 mx-auto text-center pb-5'>Our platform ensure you of security</p>
            <div className='grid grid-cols-2 lg:grid-cols-4 gap-5 pb-15'>
                <div className='bg-accent rounded-2xl p-4 md:p-6 lg:p-8'>
                    <FaUserDoctor className='w-13 h-13' />
                    <p className='text-3xl md:text-4xl lg:text-6xl font-bold my-3'>
                        <CountUp
                            end={199}
                            duration={5}
                            start={0}
                            suffix="+"
                            enableScrollSpy
                            scrollSpyDelay={500}
                        >
                            {({ countUpRef }) => <span ref={countUpRef} />}
                        </CountUp>
                    </p>
                    <p className='text-[#0F0F0F99] md:text-lg text-xl font-medium mt-4'>Total Doctors</p>
                </div>

                <div className='bg-accent rounded-2xl p-4 md:p-6 lg:p-8'>
                    <MdRateReview className='w-13 h-13'  />
                    <p className='text-3xl md:text-4xl lg:text-6xl font-bold my-3'>
                        <CountUp
                            end={467}
                            duration={5}
                            start={0}
                            suffix="+"
                            enableScrollSpy
                            scrollSpyDelay={500}
                        >
                            {({ countUpRef }) => <span ref={countUpRef} />}
                        </CountUp>
                    </p>
                    <p className='text-[#0F0F0F99] md:text-lg text-xl font-medium mt-4'>Total Reviews</p>
                </div>

                <div className='bg-accent rounded-2xl p-4 md:p-6 lg:p-8'>
                    <FaKitMedical className='w-13 h-13'  />
                    <p className='text-3xl md:text-4xl lg:text-6xl font-bold my-3'>
                        <CountUp
                            end={1900}
                            duration={5}
                            start={0}
                            suffix="+"
                            enableScrollSpy
                            scrollSpyDelay={500}
                        >
                            {({ countUpRef }) => <span ref={countUpRef} />}
                        </CountUp>
                    </p>
                    <p className='text-[#0F0F0F99] md:text-lg text-xl font-medium mt-4'>Total Patients</p>
                </div>

                <div className='bg-accent rounded-2xl p-4 md:p-6 lg:p-8'>
                    <GrUserWorker className='w-13 h-13'  />
                    <p className='text-3xl md:text-4xl lg:text-6xl font-bold my-3'>
                        <CountUp
                            end={300}
                            duration={5}
                            start={0}
                            suffix="+"
                            enableScrollSpy
                            scrollSpyDelay={500}
                        >
                            {({ countUpRef }) => <span ref={countUpRef} />}
                        </CountUp>
                    </p>
                    <p className='text-[#0F0F0F99] md:text-lg text-xl font-medium mt-4'>Total Staffs</p>
                </div>

            </div>
        </div>
    );
};

export default History;