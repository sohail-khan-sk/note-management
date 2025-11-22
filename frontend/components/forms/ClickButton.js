import { Text, TouchableOpacity, StyleSheet } from 'react-native'
import React from 'react'

const ClickButton = ({handlebtn, btnTitle, loading}) => {
  return (
    <TouchableOpacity style={styles.subBtn} onPress={handlebtn}>
        <Text style={styles.btnText}>
            {loading ? "pls wait" : btnTitle}
            </Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
    subBtn:{
        backgroundColor:"#5b615d",
        height:50,
        marginHorizontal:25,
        borderRadius:80,
        justifyContent:"center",
        marginBottom:20,
    },
    btnText:{
        color:"white",
        textAlign:"center",
        fontSize:20,
        fontWeight:"bold",
    }
})

export default ClickButton