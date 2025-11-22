import { View, Text } from 'react-native'
import React, {useContext} from 'react'
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Home from '../../screens/Home';
import Register from '../../screens/auth/Register';
import Login from '../../screens/auth/Login';
import { AuthContext } from '../../context/authContext';
import HeaderMenu from './HeaderMenu';
import Post from '../../screens/Post';
import About from '../../screens/About';
import AccountSc from '../../screens/AccountSc';
import Myposts from '../../screens/Myposts';

const ScreenMenu = () => {

    const [state] = useContext(AuthContext)
    const AuthenticatedUser = state?.user && state?.token
    const Stack = createNativeStackNavigator()
    return (
            <Stack.Navigator initialRouteName='login'>
                {AuthenticatedUser ? (
                    <>
                    <Stack.Screen name="Home" component={Home} options={{
                        title:"manage your notes",
                        headerRight:()=><HeaderMenu/>
                    }}
                    />
                    <Stack.Screen name="post" component={Post} options={{
                        title:"POST",
                        headerBackTitle:"Back",
                        headerRight:()=><HeaderMenu/>
                    }}
                    />
                    <Stack.Screen name="about" component={About} options={{
                        title:"ABOUT",
                        headerBackTitle:"Back",
                        headerRight:()=><HeaderMenu/>
                    }}
                    />
                    <Stack.Screen name="accountsc" component={AccountSc} options={{
                        title:"ACCOUNT",
                        headerBackTitle:"Back",
                        headerRight:()=><HeaderMenu/>
                    }}
                    />
                    <Stack.Screen name="Myposts" component={Myposts} options={{
                        title:"ACCOUNT",
                        headerBackTitle:"Back",
                        headerRight:()=><HeaderMenu/>
                    }}
                    />
                    </>):(
                    <>
                    <Stack.Screen name="register" component={Register} options={{headerShown:false}}/>
                    <Stack.Screen name="login" component={Login} options={{headerShown:false}}/>
                    </>
                )   
                }
            
          </Stack.Navigator>
      );
}

export default ScreenMenu