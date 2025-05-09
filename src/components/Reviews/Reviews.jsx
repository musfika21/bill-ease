import React from 'react';

const Reviews = () => {

    const reviews = [
        {
            name: 'Emma Johnson',
            review: 'This payment platform is a game-changer! Transactions are lightning-fast, and I feel secure with every purchase.',
            rating: 5,
            image: 'https://i.ibb.co.com/qMHyPrHf/hr-certification-blog-thumb.jpg'
        },
        {
            name: 'Liam Chen',
            review: 'Super easy to use, even for international payments. The low fees are a huge bonus for my small business!',
            rating: 5,
            image: 'https://i.ibb.co.com/mCFHZB2c/adf.jpg'
        },
        {
            name: 'Sophia Martinez',
            review: 'I love how seamless the checkout process is. Customer support was quick to help when I had a question.',
            rating: 4,
            image: 'https://i.ibb.co.com/ccxQbXyH/woman-with-crossed-arms-23-2147574179.jpg'
        },
        {
            name: 'Noah Patel',
            review: 'Reliable and trustworthy. I’ve been using it for months, and it’s never let me down.',
            rating: 5,
            image: 'https://i.ibb.co.com/Gvmk3YRn/serious-man-eyeglasses-confident-himself-1262-3836.jpg'
        },
    ];

    return (
        <div className='max-w-[91.66%] mx-auto base-font mb-15'>
            <h2 className='text-3xl md:text-4xl lg:text-5xl heading-font mt-15 mb-10 font-bold text-center'>Customer Reviews</h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                {reviews.map((review, index) => (
                    <div
                        key={index}
                        className="bg-white p-6 rounded-lg shadow-lg text-center hover:border hover:shadow-2xl cursor-pointer"
                    >
                        <img
                            src={review.image}
                            alt={`${review.name}'s avatar`}
                            className="w-16 h-16 rounded-full mx-auto mb-4 object-cover"
                        />
                        <div className="mb-4">
                            {Array(review.rating)
                                .fill()
                                .map((_, i) => (
                                    <span key={i} className="text-yellow-400 text-xl">
                                        ★
                                    </span>
                                ))}
                        </div>
                        <p className="text-gray-600 mb-4 italic">
                            "{review.review}"
                        </p>
                        <h3 className="text-lg font-semibold text-gray-800">
                            {review.name}
                        </h3>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Reviews;