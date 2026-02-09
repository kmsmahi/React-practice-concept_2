import React, { use } from 'react';
import Bottle from './bottle/bottle';
const Bottles = ({bottlesPromise}) => {
    const bottles=use(bottlesPromise);
    console.log(bottles);
    return (
        <div>
           <h2>Number of bottles: {bottles.length}</h2> 
        </div>
    );
};

export default Bottles;