import { View, Text, TextInput, StyleSheet } from 'react-native'
import React from 'react'

const InputBox = ({
    inputTitle,
    keyboardType,
    autoComplete,
    secureTextEntry=false,
    value,
    setValue,
}) => {
  return (
    <View>
      <Text>{inputTitle}</Text>
          <TextInput
            style={styles.textInput}
            // placeholder="Enter your email"
            keyboardType={keyboardType}
            autoComplete={autoComplete}
            autoCorrect={false}
            secureTextEntry={secureTextEntry}
            value={value}
            onChangeText={(text)=>setValue(text)}
          />
    </View>
  )
}

const styles = StyleSheet.create({
    textInput: {
      height:40,
      marginBottom:20,
      backgroundColor:"white",
      borderRadius:10,
      marginTop:10,
      paddingLeft:20,
      color:"#af9f85",
    },
  });

export default InputBox