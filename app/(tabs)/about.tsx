import { Image } from 'expo-image'
import React from 'react'
import { Text, View } from 'react-native'

const about = () => {
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center'}}>
      <Text>Welcome to About screen</Text>
      <Image source={require('../../assets/images/icon.png')}
       style={{ width: 200, height: 200 }} />
    </View>
  )
}

export default about