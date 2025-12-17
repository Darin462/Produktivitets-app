import React, { useEffect, useState } from 'react';
import { View, ActivityIndicator, Text } from 'react-native';
import MapView, { Marker, Circle} from 'react-native-maps';
import mapStyle from '../styles/map-style';

import useLocation from '../components/useLocation'
import OverlayC from '../components/overlayComponent'

export default function MapScreen({ overlay,time }) {
  const { location, errorMsg, requestLocation } = useLocation();
  const [mapReady, setMapReady] = useState(false);
  const [mapStyle, setMapStyle] = useState([]);

  useEffect(() => {
    // Ask for location when this component mounts
    requestLocation();
  }, []);

  if (errorMsg) return <Text>{errorMsg}</Text>;
  if (!location) return <ActivityIndicator style={{ flex: 1 }} size="large" />;
  if (overlay == true) {
      return (
        <MapView
          style={{ flex: 1 }}
          customMapStyle={mapStyle}
          initialRegion={location}
          showsUserLocation={true}
          onMapReady={() => {setMapReady(true); setMapStyle(require("../styles/map-style"))}}
        >
        <OverlayC overlay={overlay} time={time} location={location}/>            
        </MapView>
      );
  } else {
    return (
        <MapView
          style={{ flex: 1 }}
          customMapStyle={mapStyle}
          initialRegion={location}
          showsUserLocation={true}
          onMapReady={() => {setMapReady(true); setMapStyle(require("../styles/map-style"))}}
        >
          {mapReady && <Marker coordinate={location} title="You are here" />}
        </MapView>
      );
  }
}
