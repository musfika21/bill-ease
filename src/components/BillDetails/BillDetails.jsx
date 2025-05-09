import React from 'react';
import { HiOutlineCurrencyBangladeshi } from 'react-icons/hi';
import { MdDateRange } from 'react-icons/md';
import { Link } from 'react-router';

const BillDetails = ({ bill }) => {
    const { id, organization, icon, amount, date } = bill;

    return (
        <div className='rounded-2xl'>
            <div className=" bg-base-300 shadow-sm">
                <div className="bg-primary p-2 flex justify-start items-center">
                    <img
                        src={icon}
                        className="w-16 h-16 object-contain"
                    />
                </div>
                <div className="card-body">
                    <h2 className=" heading-font font-medium text-xl">{organization}</h2>
                    <p className='flex items-center justify-between text-lg font-medium'><HiOutlineCurrencyBangladeshi className='w-7 h-7' />{amount}</p>
                    <p className='flex items-center justify-between text-lg font-medium'><MdDateRange className='w-7 h-7' />{date}
                    </p>
                    <div className="card-actions justify-end">
                        <Link to={`/bills/${id}`}>
                        <button className="btn btn-info text-white">View Details</button>
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default BillDetails;