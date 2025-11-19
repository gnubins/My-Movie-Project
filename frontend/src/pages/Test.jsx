import React from 'react';

const Test = () => {
    const [number, setNumber] = React.useState(0);
    // const addHandle = () => {
    //     setNumber(number);
    // }
    return (
        <div>
            <p>{number}</p>
            <button onClick={()=> setNumber(number + 1)}></button>
        </div>
    );
};

export default Test;