import { View, Text, TouchableOpacity, StyleSheet } from 'react-native'
import React from 'react'
import FontAwesome5 from "react-native-vector-icons/FontAwesome5"
import { useNavigation, useRoute } from '@react-navigation/native';

const FooterMenu = () => {
    const navigation = useNavigation()
    const route = useRoute()

  return (
    <View style={styles.container}>
        <TouchableOpacity onPress={()=> navigation.navigate('Home')}>
            <FontAwesome5 name='home' style={styles.iconStyle}
            color={route.name === "Home" && "gray"}/>
            <Text>Home</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={()=> navigation.navigate('post')}>
        <FontAwesome5 name='folder-plus' style={styles.iconStyle}
            color={route.name === "post" && "gray"}/>
            <Text>Post</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={()=> navigation.navigate('Myposts')}>
        <FontAwesome5 name='list' style={styles.iconStyle}
            color={route.name === "Myposts" && "gray"}/>
            <Text>My Posts</Text>
        </TouchableOpacity>
        
        <TouchableOpacity onPress={()=> navigation.navigate('accountsc')}>
        <FontAwesome5 name='user' style={styles.iconStyle}
            color={route.name === "accountsc" && "gray"}/>
            <Text>Account</Text>
        </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
    container:{
        flexDirection:"row",
        margin:10,
        justifyContent:"space-between",
    },
    iconStyle:{
        marginBottom:3,
        alignSelf:"center",
        fontSize:22,
    }
})

export default FooterMenu