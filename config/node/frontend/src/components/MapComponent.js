import React, {useRef, useEffect} from 'react';
import Map from 'ol/Map';
import TileLayer from 'ol/layer/Tile';
import OSM from 'ol/source/OSM';
import View from 'ol/View';
import {TileWMS} from 'ol/source';
import {useGeographic} from 'ol/proj';
import 'ol/ol.css';

function MapComponent() {

    const mapRef = useRef(null);

    useGeographic();

    useEffect(()=>{
        const map = new Map({
            target: mapRef.current,
            layers: [
            // podkład
            new TileLayer({source: new OSM()}),
            // rzeki
            new TileLayer({
                source: new TileWMS({
                    url: 'http://localhost:9004/geoserver/prge/wms?',
                    params: {
                        'LAYERS': 'prge:lomza_rzeki',
                        'TILED': true
                    },
                    serverType: 'geoserver',
                    transition: 0
                })
            }),
            // tory kolejowe
            new TileLayer({
                source: new TileWMS({
                    url: 'http://localhost:9004/geoserver/prge/wms?',
                    params: {
                        'LAYERS': 'prge:lomza_tory',
                        'TILED': true
                    },
                    serverType: 'geoserver',
                    transition: 0
                })
            }),
            // drogi
            new TileLayer({
                source: new TileWMS({
                    url: 'http://localhost:9004/geoserver/prge/wms?',
                    params: {
                        'LAYERS': 'prge:lomza_drogi',
                        'TILED': true
                    },
                    serverType: 'geoserver',
                    transition: 0
                })
            }),
            // jezdnie
            new TileLayer({
                source: new TileWMS({
                    url: 'http://localhost:9004/geoserver/prge/wms?',
                    params: {
                        'LAYERS': 'prge:lomza_jezdnie',
                        'TILED': true
                    },
                    serverType: 'geoserver',
                    transition: 0
                })
            }),
            // budynki
            new TileLayer({
                source: new TileWMS({
                    url: 'http://localhost:9004/geoserver/prge/wms?',
                    params: {
                        'LAYERS': 'prge:lomza_budynki',
                        'TILED': true
                    },
                    serverType: 'geoserver',
                    transition: 0
                })
            })
            ],
            view: new View(
                {
                    center: [22.07, 53.18], zoom: 13
                }
            )
        })

        return () => map.setTarget(undefined);

    },[])

    return (
        <div className='mapComponent' ref={mapRef} style={{height: '100vh'}}></div>
    );
}
export default MapComponent;