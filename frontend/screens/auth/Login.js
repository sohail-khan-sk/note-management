import { View, Text, StyleSheet, TextInput, Alert } from 'react-native'
import React,{useState, useContext} from 'react'
import InputBox from '../../components/forms/InputBox';
import ClickButton from '../../components/forms/ClickButton';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios'
import { AuthContext } from '../../context/authContext';


const Login = ({navigation}) => {

    const [state,  setState] = useContext(AuthContext)

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);

    const handlebtn = async () =>{
        try {
            setLoading(true)
            if(!email || !password){
                Alert.alert("pls fill all fields")
                setLoading(false);
                return;
            }
            setLoading(false)
            const {data} = await axios.post('/login',{email,password});
            setState(data)
            await AsyncStorage.setItem('@auth',JSON.stringify(data));
            alert(data && data.message)
            navigation.navigate('Home')
            console.log('Login Data==>', {email,password});
        } catch (error) {
          alert(error.response.data.message)
            setLoading(false)
            console.log(error);
        }
    }

    const getLocalStorageData = async() =>{
      let data = await AsyncStorage.getItem('@auth')
      console.log('local storage ==> ',data);
    }

    getLocalStorageData();    
    return (
        <View style={styles.container}>
            <Text style={styles.pageTitle}>Login</Text>
            <View style={{ marginHorizontal: 20 }}>
                <InputBox
                    inputTitle={'Email'}
                    keyboardType='email-address'
                    autoComplete="email"
                    value={email}
                    setValue={setEmail} />
                <InputBox
                    inputTitle={'password'}
                    secureTextEntry={true}
                    autoComplete="password"
                    value={password}
                    setValue={setPassword} />
            </View>
            {/* <Text>{JSON.stringify({ name, email, password }, null, 4)} </Text> */}
            <ClickButton btnTitle='login' loading={loading}
            handlebtn={handlebtn}
            />
            <Text style = {styles.linkText}>Don't have an account
            <Text style = {styles.link} onPress={()=> navigation.navigate("register")}>  REGISTER</Text>{" "}
            </Text>
        </View>
    );
}


const styles = StyleSheet.create({
    container:{
      flex:1,
      justifyContent:"center",
      backgroundColor:"grey"
    },
    pageTitle:{
      fontSize:40,
      fontWeight:"bold",
      textAlign:"center",
      color:"white",
      marginBottom:20,
    },
    textInput: {
      height:40,
      marginBottom:20,
      backgroundColor:"white",
      borderRadius:10,
      marginTop:10,
      paddingLeft:20,
      color:"#af9f85",
    },
    linkText:{
      textAlign:"center",
    },
    link:{
      color:"lightblue",

    }
  });

export default Login