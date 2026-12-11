import React from 'react';
import {Button} from '@mui/material';
import {Link} from 'react-router-dom';


function Home() {
    return (
        <div>
            <h1>Geoportal</h1>
            <h2>Geoportal poświęcony tematyce geograficznej</h2>
            <Button
                component={Link}
                to="/services"
            >Wejdź</Button>


        </div>
    );
}

export default Home;