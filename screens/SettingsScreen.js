import { View, Text, Stylesheet } from "react-native-web";

export default function SettingsScreen(){
    return(
        <View style={styles.container}>
            <Text style={styles.title}>Settings Screen</Text>
            <Text style={styles.subtitle}>This is the third tab</Text>
        </View>
    );
}

const styles = Stylesheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#B0E4CC',
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#285A48',
    },
    subtitle: {
        fontSize: 16,
        color: '#285A48',
        marginTop: 8,
    },
});