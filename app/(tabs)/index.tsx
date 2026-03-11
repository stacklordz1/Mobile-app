import { Image } from 'expo-image';
import { Link, useRouter } from 'expo-router';
import { ActivityIndicator, Button, Text, View } from "react-native";

export default function Index() {
  const router = useRouter()
  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Text style={{
        color: "Black", fontSize: 20, fontWeight: 'bold', fontStyle: 'italic',
        padding: 8
      }}>Welcome to Home screen</Text>

      <Image
        source={require("../../assets/images/android-icon-foreground.png")}
        style={{ width: 400, height: 400 }}
      />
      <Link href={'/about'}>Go to About Screen</Link>
      <Button title='Naviagte' onPress={() => router.push('/about')} />
      <ActivityIndicator size={'large'} />
    </View>
  );
}