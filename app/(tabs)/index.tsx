import { useState } from "react";
import {
  View,
  Text,
  Button,
  StyleSheet,
  Alert,
} from "react-native";

import MapView, { Marker, MapPressEvent } from "react-native-maps";
import * as Location from "expo-location";

export default function HomeScreen() {
  const [location, setLocation] = useState<{
    latitude: number;
    longitude: number;
  } | null>(null);

  
  const getLocation = async () => {
    const { status } =
      await Location.requestForegroundPermissionsAsync();

    if (status !== "granted") {
      Alert.alert(
        "Permission Denied",
        "Location permission is required"
      );
      return;
    }

    const currentLocation =
      await Location.getCurrentPositionAsync({});

    setLocation({
      latitude: currentLocation.coords.latitude,
      longitude: currentLocation.coords.longitude,
    });
  };

  
  const handleMapPress = (event: MapPressEvent) => {
    const coords = event.nativeEvent.coordinate;

    setLocation({
      latitude: coords.latitude,
      longitude: coords.longitude,
    });
  };

  
  const handleDragEnd = (event: any) => {
    const coords = event.nativeEvent.coordinate;

    setLocation({
      latitude: coords.latitude,
      longitude: coords.longitude,
    });
  };

  return (
    <View style={styles.container}>
      <Button
        title="Get Geo Location"
        onPress={getLocation}
      />

      {location && (
        <>
          <Text style={styles.text}>
            Latitude: {location.latitude}
          </Text>

          <Text style={styles.text}>
            Longitude: {location.longitude}
          </Text>

          <MapView
            style={styles.map}
            region={{
              latitude: location.latitude,
              longitude: location.longitude,
              latitudeDelta: 0.01,
              longitudeDelta: 0.01,
            }}
            onPress={handleMapPress}
          >
            <Marker
              coordinate={location}
              draggable
              onDragEnd={handleDragEnd}
            />
          </MapView>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 50,
  },

  map: {
    flex: 1,
    marginTop: 20,
  },

  text: {
    fontSize: 16,
    marginTop: 10,
    marginLeft: 10,
  },
});