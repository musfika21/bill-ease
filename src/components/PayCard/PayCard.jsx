import React, { useContext, useState, useEffect } from 'react';
import Swal from 'sweetalert2';
import { AuthContext } from '../../contexts/AuthContext';

const PayCard = ({ bill }) => {
    const { currentBalance, setCurrentBalance, user } = useContext(AuthContext);
    const { id, bill_type, icon, organization, amount, date } = bill;
    const [payment, setPayment] = useState(false);

    useEffect(() => {
        if (user && typeof window !== 'undefined') {
            const payments = JSON.parse(localStorage.getItem(`payments_${user.uid}`) || '[]');
            const isPaid = payments.some((p) => p.id === id);
            setPayment(isPaid);
        }
    }, [user, id]);

    const handlePay = () => {
        if (currentBalance >= amount) {
            setCurrentBalance(currentBalance - amount);

            if (user && typeof window !== 'undefined') {
                const payments = JSON.parse(localStorage.getItem(`payments_${user.uid}`) || '[]');
                payments.push({
                    id,
                    bill_type,
                    organization,
                    amount,
                    date,
                    timestamp: new Date().toISOString(),
                });
                localStorage.setItem(`payments_${user.uid}`, JSON.stringify(payments));
            }

            Swal.fire({
                title: "Payment Successful",
                icon: "success",
                draggable: true,
            });
            setPayment(true);
        } else {
            Swal.fire({
                title: "Insufficient Balance",
                icon: "error",
                draggable: true,
            });
        }
    };

    return (
        <div className="w-full max-w-4xl mx-auto bg-white rounded-lg shadow-lg p-6 md:p-8 border border-gray-200">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/*Organization Logo */}
                <div className="relative flex flex-col items-center justify-between">
                    <img
                        src={icon}
                        alt={`${organization} logo`}
                        className="w-full object-contain mb-4"
                    />
                </div>

                {/* Bill Details */}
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
                        disabled={payment || currentBalance < amount || !user}
                        className="w-full btn btn-primary mt-6 disabled:opacity-50"
                    >
                        Pay Bill
                    </button>
                </div>
            </div>
        </div>
    );
};

export default PayCard;