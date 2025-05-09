import React from 'react';

const PayCard = ({ bill }) => {
    const { bill_type, icon, organization, amount, date } = bill;

    const handlePay = () =>{

    }

    return (
        <div className="w-full max-w-4xl mx-auto bg-white rounded-lg shadow-lg p-6 md:p-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Left Column: Organization Logo and Bill Type Icon */}
                <div className="relative flex flex-col items-center justify-between">
                    <img
                        src={icon}
                        alt={`${organization} logo`}
                        className="h-full object-contain mb-4"
                    />
                </div>

                {/* Right Column: Bill Details */}
                <div className="flex flex-col justify-between">
                    <div>
                        <h2 className="text-2xl font-bold text-gray-800 mb-2">{organization}</h2>
                        <p className="text-sm text-gray-500 mb-4">{bill_type}</p>
                        <div className="border-t border-gray-200 pt-4">
                            <div className="flex justify-between mb-2">
                                <span className="text-gray-600 font-medium">Amount:</span>
                                <span className="text-gray-800 font-semibold">
                                    {typeof amount === 'number' ? `${amount.toFixed(2)} BDT` : amount}
                                </span>
                            </div>
                            <div className="flex justify-between mb-2">
                                <span className="text-gray-600 font-medium">Due Date:</span>
                                <span className="text-gray-800">{date}</span>
                            </div>
                        </div>
                    </div>
                    <button 
                        onClick={handlePay}
                        className="w-full btn btn-primary mt-6">
                        Pay Bill
                    </button>
                </div>
            </div>
        </div>
    );
};

export default PayCard;