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
import LayerGroup from 'ol/layer/Group';
import LayerSwitcher from 'ol-layerswitcher';
import 'ol-layerswitcher/dist/ol-layerswitcher.css';

function MapComponent() {

    const mapRef = useRef(null);

    useGeographic();

    useEffect(()=>{

        // podkład
        const osm = new TileLayer({
            title: 'mapa bazowa OSM',
            source: new OSM()
        });

        // warstwy WMS (kafelki z GeoServera)
        const warstwyWMS = new LayerGroup({
            title: 'Warstwy WMS',
            layers: [
                // rzeki
                new TileLayer({
                    title: 'rzeki',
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
                    title: 'tory kolejowe',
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
                    title: 'drogi',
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
                    title: 'jezdnie',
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
                    title: 'budynki',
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
            ]
        });

        // warstwy WFS (wektory z GeoServera)
        const warstwyWFS = new LayerGroup({
            title: 'Warstwy WFS',
            layers: [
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
            ]
        });

        const map = new Map({
            target: mapRef.current,
            layers: [osm, warstwyWMS, warstwyWFS],
            view: new View(
                {
                    center: [22.07, 53.18], zoom: 13
                }
            )
        });

        // okienko z warstwami (prawy górny róg)
        const layerSwitcher = new LayerSwitcher({
            activationMode: 'click',
            startActive: true,
            groupSelectStyle: 'children'
        });
        map.addControl(layerSwitcher);

        return () => map.setTarget(undefined);

    },[])

    return (
        <div className='mapComponent' ref={mapRef} style={{height: '100vh'}}></div>
    );
}
export default MapComponent;