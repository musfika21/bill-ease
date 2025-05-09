import React from 'react';
import SimpleSlider from '../../components/HomeSlider/SimpleSlider';
import Organization from '../../components/Organization/Organization';
import Services from '../../components/billServices/Services';
import HomeBanner from '../../components/HomeBanner/HomeBanner';
import Reviews from '../../components/Reviews/Reviews';
import History from '../../components/History/History';

const Home = () => {
    return (
        <div>
            <SimpleSlider/>
            <Organization/>
            <HomeBanner/>
            <Services/>
            <Reviews/>
            <History/>
        </div>
    );
};

export default Home;