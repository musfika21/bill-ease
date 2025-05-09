import React, { useEffect, useState } from 'react';
import { useLoaderData } from 'react-router';
import BillDetails from '../../components/BillDetails/BillDetails';

const Bills = () => {

    const billsData = useLoaderData();
    // console.log(billsData);

    const [displayBills, setDisplayBills] = useState([]);
    const [showAll, setShowAll] = useState(false);
    // console.log(displayBills);

    useEffect(() => {
        if (showAll) {
            setDisplayBills(billsData)
        } else {
            setDisplayBills(billsData.slice(0, 9))
        }
    }, [billsData, showAll]);

    return (
        <div className='pt-[88px] sm:pt-[110px] pb-5 w-11/12 mx-auto base-font'>
            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5'>
                {
                    displayBills.map((bill) =>
                        <BillDetails
                            key={bill.id}
                            bill={bill}
                        />)
                }
            </div>
            <div className='flex justify-center'>
                <button
                    onClick={() => {
                        setShowAll(prev => !prev)
                        if (showAll) {
                            window.scrollTo(0, 0)
                        }
                    }}
                    className='btn btn-primary mt-5 px-7'>{showAll ? "Show Less" : "Show All"}
                </button>
            </div>
        </div>
    );
};

export default Bills;