import React, {useRef, useEffect} from 'react';
import Map from 'ol/Map';
import TileLayer from 'ol/layer/Tile';
import OSM from 'ol/source/OSM';
import View from 'ol/View';
import {TileWMS} from 'ol/source';
import {useGeographic} from 'ol/proj';
import 'ol/ol.css';
import VectorLayer from 'ol/layer/Vector';
import VectorSource from 'ol/source/Vector';
import GeoJSON from 'ol/format/GeoJSON';
import {Style, Stroke} from 'ol/style';
import 'ol/ol.css'
import LayerSwitcher from 'ol-layerswitcher'
import 'ol-layerswitcher/dist/ol-layerswitcher.css'
import './MapComponent.css'

function MapComponent() {

    const mapRef = useRef(null);

    useGeographic();

    useEffect(()=>{
        const map = new Map({
            target: mapRef.current,
            layers: [

                new LayerGroup({
                    title:"mapa bazowa OSM",
                    layers: [
                        //WMS OSM
                        new TileLayer({
                            source:newOSM(),
                        })
                    ]
                })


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
            }),
            // WFS - budynki jako wektory
            new VectorLayer({
                title: 'budynki WFS',
                source: new VectorSource({
                    format: new GeoJSON(),
                    url: 'http://localhost:9004/geoserver/prge/ows?service=WFS&version=1.0.0&request=GetFeature&typeName=prge%3Alomza_budynki&outputFormat=application%2Fjson&maxFeatures=50&srsName=EPSG:3857'
                }),
                style: new Style({
                    stroke: new Stroke({
                        color: '#1b72e1',
                        width: 2
                    })
                })
            })
            ],
            view: new View(
                {
                    center: [22.07, 53.18], zoom: 13
                }
            )
        });

        const LayerSwitcher = new LayerSwitcher({
            activation: 'click',
            startActive: true,
            groupSelectStyle: 'children',
            reverse: true
        })
        map.addControl(LayerSwitcher)
        return () => map.setTarget(null);

    },[])

    return (
        <div className='mapComponent' ref={mapRef} style={{height: '100vh'}}></div>
    );
}
export default MapComponent;