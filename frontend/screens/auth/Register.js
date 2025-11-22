import { View, Text, StyleSheet, TextInput, Alert } from 'react-native'
import React,{useState} from 'react'
import InputBox from '../../components/forms/InputBox';
import ClickButton from '../../components/forms/ClickButton';
import axios from 'axios'

function Register({navigation}) {
    const [name, setname] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);

    const handlebtn = async () =>{
        try {
            setLoading(true)
            if(!name || !email || !password){
                Alert.alert("pls fill all fields")
                setLoading(false)
                return;
            }
            setLoading(false)
            const {data} = await axios.post('/register',{name,email,password});
            alert(data && data.message)
            navigation.navigate('ogin')
            console.log('Register Data==>', {name,email,password});
        } catch (error) {
            alert(error.response.data.message)
            setLoading(false)
            console.log(error);
        }
    }
    return (
        <View style={styles.container}>
            <Text style={styles.pageTitle}>Register</Text>
            <View style={{ marginHorizontal: 20 }}>
                <InputBox
                    inputTitle={'name'}
                    value={name}
                    setValue={setname} />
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
            <ClickButton btnTitle='Register' loading={loading}
            handlebtn={handlebtn}
            />
            <Text style = {styles.linkText}>Alredy have an account
            <Text style = {styles.link} onPress={()=> navigation.navigate("login")}>  LOGIN</Text>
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

export default Register
