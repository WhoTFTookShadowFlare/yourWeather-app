import { useNavigation } from "@react-navigation/native";
import { Text, TouchableOpacity, StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useWeather } from "../context/WeatherContext";
import { useEffect } from "react";
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';

export default function Home() {
	const navigation = useNavigation();

	const { weather, fetchWeather } = useWeather();

	useEffect(() => {
		fetchWeather();
	}, []);

	return <SafeAreaView style={styles.containerStyle} edges={[ "bottom", "left", "right" ]}>
		<Text style={styles.titleStyle}>Temperature</Text>
		<Text style={styles.nameStyle}>Location</Text>
		<MaterialCommunityIcons style={styles.symbolStyle} name="weather-cloudy" color="white" />
		<Text style={styles.textstyle}>Description</Text>

		<View style={styles.buttons}>
		<TouchableOpacity 
			style={styles.buttonStyle}
			onPress={() => {
			navigation.navigate("ViewDate", { date: new Date().toDateString() });
		}}>
			<Text style={{ color: '#fff', fontSize: 30, textAlign: 'center' }}>Forecast</Text>
		</TouchableOpacity>
		<TouchableOpacity 
			style={styles.buttonStyle}
			onPress={() => {
			navigation.navigate("ViewDetailed");
		}}>
			<Text style={{ color: '#fff', fontSize: 30, textAlign: 'center' }}>Details</Text>
		</TouchableOpacity>
		</View>
		{/* <FlatList
		  data={names}
		  keyExtractor={(k) => k.id}
		  renderItem={({ item }) => (
		  <View>
		   <Text>{item.name}</Text>
		  </View>
		  )}
		/> */}
	</SafeAreaView>
}

const styles = StyleSheet.create({
	containerStyle: {
		...StyleSheet.absoluteFill,
		backgroundColor: "#0d1048",
		flex: 1,
		alignItems: "center",
		justifyContent: "center", 
		fontWeight: "bold"
	},
	buttonStyle: {
		borderColor: "#59bcff",
		backgroundColor: "#2b4bcb",
		borderRadius: 5,
		borderWidth: 2,
		margin: 10,
		padding: 5,

		width: 150,
	},
	buttons: {
		flexDirection: "row",
		alignItems: "center",
		justifyContent: "center",
		
	},
	txtDate: {
		fontSize: 15,
		color: "white",
		textAlign: "center"
	},
	txtTemperature: {
		fontSize: 20,
		color: "white",
		textAlign: "center"
	},
	titleStyle: {
		fontSize: 50,
		color: "white",
	},
	nameStyle: {
		fontSize: 30,
		color: "white",
	},
	textstyle: {
		fontSize: 15,
		color: "white",
	},
	symbolStyle: {
		fontSize: 150,
		color: "white",
	}
});
