import React,{createContext, useContext, useEffect, useState} from 'react'
import AsyncStorage from '@react-native-async-storage/async-storage'
import axios from 'axios';

const AuthContext = createContext()

const AuthProvider = ({children}) =>{
    const [state,setState] = useState({
        user:null,
        token:"",
    });

    useEffect(() => {
        const loadLocalStorageData = async () =>{
            let data = await AsyncStorage.getItem('@auth')
            let loginData = JSON.parse(data)
            setState({...state, user:loginData?.user, token:loginData?.token})
        };
        loadLocalStorageData();
    }, []);
    
    let token = state && state.token

    axios.defaults.headers.common["Authorization"] = `bearer ${token}`
    axios.defaults.baseURL = 'http://192.168.1.17:8080/api'

    return(
        <AuthContext.Provider value={[state, setState]}>
            {children}
        </AuthContext.Provider>
    )
};

export {AuthContext, AuthProvider};;
