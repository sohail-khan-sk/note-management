import { View, Text, StyleSheet, Image, TextInput, TouchableOpacity, ScrollView } from 'react-native'
import React, {useContext, useState} from 'react'
import { AuthContext } from '../context/authContext'
import FooterMenu from '../components/Menus/FooterMenu'
import axios from 'axios'

const AccountSc = () => {
    const [state, setState] = useContext(AuthContext)
    const {user, token} = state;
    const [name, setName] = useState(user?.name);
    const [password, setPassword] = useState(user?.password);
    const [email] = useState(user?.email);
    const [loading, setLoading] = useState(false)

    const handleUpdate = async() => {
        try {
            setLoading(true)
            const {data} = await axios.put("/update-user",{
                name, password, email
            },{
                headers:{
                Authorization:`bearer ${token && token}`
                }
            })
            setLoading(false)
            let UD = JSON.stringify(data)
            setState({...state, user:UD?.updatedUser})
            alert(data && data.message)
        } catch (error) {
            alert(error.response.data.message)
            setLoading(false)
            console.log(error);
        }
    }
    return (
      <View style={styles.container}>
        <ScrollView>
        <View style={{ alignItems:"center"}}>
            <Image source={{uri:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT-HmAlYRaMiTx6PqSGcL9ifkAFxWHVPvhiHQ&s"}}
            style={{ height:200, width:200, borderRadius:100 }}/>
        </View>
        <Text style={styles.warn}>* currently you can update your name and password *</Text>
        <View style={styles.input}>
            <Text style={styles.inputText}>NAME</Text>
            <TextInput style={styles.inputBox}value={name} onChangeText={(text) => setName(text)}/>
        </View>
        <View style={styles.input}>
            <Text style={styles.inputText}>EMAIL</Text>
            <TextInput style={styles.inputBox}value={email} editable={false}/>
        </View>
        <View style={styles.input}>
            <Text style={styles.inputText}>PASSWORD</Text>
            <TextInput style={styles.inputBox}value={password} onChangeText={(text) => setPassword(text)} secureTextEntry={true}/>
        </View>
        <View style={styles.input}>
            <Text style={styles.inputText}>ROLE</Text>
            <TextInput style={styles.inputBox}value={state?.user.role} editable={false}/>
        </View>
        <View style={{alignItems:"center"}}>
            <TouchableOpacity style={styles.updBtn} onPress={handleUpdate}>
                <Text style={{color:"white", fontSize:16}}>
                    {loading? "pls wait" : "Update Profile"}</Text>
            </TouchableOpacity>
        </View>
        </ScrollView>
        <View style={{ flex:1, justifyContent:"flex-end"}}>
      <FooterMenu />
      </View>
      </View>
    );
}

const styles = StyleSheet.create({
    container:{
      flex:1,
      justifyContent:"space-between",
      margin:10,
    },
    warn:{
        color:'red',
        textAlign:"center"
    },
    input:{
        marginTop:20,
        flexDirection:"row",
        justifyContent:"center",
        alignItems:"center",
    },
    inputText:{
        fontWeight:"bold",
        width:80,
        color:"gray",
    },
    inputBox:{
        width:250,
        backgroundColor:"#ffffff",
        marginLeft:10,
        fontSize:15,
        paddingLeft:10,
        borderRadius:5
    },
    updBtn:{
        backgroundColor:"black",
        // color:"gray",
        height:40,
        width:200,
        borderRadius:10,
        marginTop:30,
        alignItems:"center",
        justifyContent:"center",
    }
  })

export default AccountSc