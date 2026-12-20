import React, {useRef, useEffect} from 'react';
import Map from 'ol/Map';
import TileLayer from 'ol/layer/Tile';
import OSM from 'ol/source/OSM';
import View from 'ol/View';
import {useGeographic} from 'ol/proj';
import 'ol/ol.css';
import {TileWMS} from 'ol/source';

function MapComponent() {

    const mapRef = useRef(null);

    useGeographic();

    useEffect(()=>{
        const map = new Map({
            target: mapRef.current,
            layers: [
                new TileLayer({
                    source: new OSM()
                }),],
                new TileLayer({
                    url: 'http://localhost:9004/geoserver/prge/wms?'
                    params: {
                        "LAYERS": "NAZWA PROJEKTU_NAZWA WARSTWY" //co poprawne dla geoserwera
                    }
                })
            view: new View(
                {
                    center: [21,52.23], zoom: 6
                }
            )
        })

    },[])

    return (
        <div className='mapComponent' ref={mapRef} style={{height: '100vh'}}></div>
    );
}
export default MapComponent;