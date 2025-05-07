import React from 'react';
import SimpleSlider from '../../components/HomeSlider/SimpleSlider';
import Organization from '../../components/Organization/Organization';
import Services from '../../components/billServices/Services';

const Home = () => {
    return (
        <div>
            <SimpleSlider/>
            <Organization/>
            <Services/>
        </div>
    );
};

export default Home;