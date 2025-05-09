import React from 'react';
import { Link, useLoaderData, useParams } from 'react-router';
import PayCard from '../PayCard/PayCard';

const BillCardDetails = () => {
    const billsData = useLoaderData();
    const { id } = useParams(); // Destructure id from params

    // Find the bill where pay.id matches params.id
    const bill = billsData.find((pay) => pay.id == id); // Loose equality to handle string vs. number
// console.log(bill)
    // Handle case where bill is not found
    if (!bill) {
        return (
            <div className="base-font pt-30 text-center">
                <h1 className="text-2xl font-bold text-red-600">Bill Not Found</h1>
                <p>No bill matches the provided ID: {id}</p>
                <Link to='/bills'>
                    <button className='btn btn-primary mt-4'>Go Back</button>
                </Link>
            </div>
        );
    }

    return (
        <div className="base-font pt-30 pb-10 w-11/12 mx-auto">
            <h1 className="heading-font text-3xl font-bold mb-8 text-center">Bill Details</h1>
            <PayCard
                bill = {bill}
            />
            <div className='flex justify-center mt-10'>
                <Link to='/bills'>
                    <button className='btn btn-primary'>Go Back</button>
                </Link>
            </div>
        </div>
    );
};

export default BillCardDetails;