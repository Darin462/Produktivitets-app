
import React, { useEffect, useState } from 'react';
import { View, ActivityIndicator, Text } from 'react-native';
import MapView, { Marker, Circle} from 'react-native-maps';
import useLocation from '../components/useLocation'

export default function OverlayC({ overlay, time, location }) {
    if (overlay == false) {
        return(<></>);
    } else {
        if (time == "day") {
            return (
                <Circle
                    center={location}
                    radius={50} // meters
                    strokeColor="#0000cc"
                    fillColor="rgba(0,0,255,0.3)"
                />
            );
        } else if (time == "week") {
            return (
                <>
                    <Circle center={location} radius={50} strokeColor="#0000cc" fillColor="rgba(0,0,255,0.3)"/>
                    <Circle center={{ latitude: 59.9194036, longitude: 10.754537563775623 }} radius={20} strokeColor="#0000cc" fillColor="rgba(0,0,255,0.3)" />
                </> 
            );
        } else {
            return (
                <Circle
                    center={location}
                    radius={5000} // meters
                    strokeColor="#0000cc"
                    fillColor="rgba(0,0,255,0.3)"
                />
            );
        }
    }
}
