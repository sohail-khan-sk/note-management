import { View, Text, StyleSheet, TextInput, ScrollView, TouchableOpacity } from 'react-native'
import React, {useState, useContext} from 'react'
import FooterMenu from '../components/Menus/FooterMenu';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
import axios from 'axios'
import { PostContext } from '../context/postContext';

const Post = ({navigation}) => {
  const [title, setTitle] = useState("")
  const [description, setDescription] = useState("")
  const [loading, setLoading] = useState(false)

  const [posts, setPosts] = useContext(PostContext)

  const handlePost = async() => {
    try {
      setLoading(true)
      if(!title){
        alert("pls add post title")
      }
      if(!description){
        alert("pls add post description")
      }
      const {data} = await axios.post("/post/create-post",{title, description});
      setLoading(false);
      setPosts([...posts, data?.posts])
      alert(data?.message)
      navigation.navigate("Home")
    } catch (error) {
      alert(error.response.data.message || error.message)
      setLoading(false);
      console.log(error);
    }
  }
    return (
        <View style={styles.container}>
          <ScrollView>
          <View style={{alignItems:"center"}}>
            <Text style={styles.heading}>Create a Post</Text>
            <TextInput style={styles.inpBox}placeholder='Add Post Title' placeholderTextColor={"gray"} value={title}
            onChangeText={(text) => setTitle(text)} />
            <TextInput style={styles.inpBox}placeholder='Add Post Description' placeholderTextColor={"gray"} 
            multiline={true} numberOfLines={8} value={description}
            onChangeText={(text) => setDescription(text)}/>
          </View>
          <View style={{alignItems:"center"}}>
            <TouchableOpacity style={styles.postBtn} onPress={handlePost}>
              <Text style={{color:"#ffffff",fontSize:16, fontWeight:"bold"}}>
                <FontAwesome5 name='plus' size={18}/>{"   "}CREATE POST</Text>
            </TouchableOpacity>
          </View>
          </ScrollView>
            <View style={{ flex:1,                        justifyContent:"flex-end"}}>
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
    heading:{
      color:"black",
      fontSize:25,
      fontWeight:"bold",
      textTransform:"uppercase",
    },
    inpBox:{
      backgroundColor:"#ffffff",
      textAlignVertical:"top",
      paddingTop:10,
      width:320,
      marginTop:30,
      fontSize:12,
      paddingLeft:10,
      borderColor:"gray",
      borderWidth:1,
      borderRadius:10,
    },
    postBtn:{
      backgroundColor:"black",
      width:200,
      marginTop:30,
      height:40,
      borderRadius:20,
      alignItems:"center",
      justifyContent:"center",
    }
  })

export default Post