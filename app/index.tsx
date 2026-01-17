import { View,Text,TextInput,TouchableOpacity, StyleSheet } from "react-native";
import AsyncStorage from '@react-native-async-storage/async-storage'
import { useEffect, useState } from "react";
export default function Home(){
   const [text,SetText] = useState("")
    const [fruit,setFruit] = useState("")

        useEffect(() =>{
            loadFruit()
        },[])

        
    async function saveFruit(){
        await AsyncStorage.setItem("fruit", text)
        setFruit(text)
        SetText("")
    }

        async function loadFruit(){
            const data = await AsyncStorage.getItem("fruit")
            if(data != null){
                setFruit(data)
            }
        }
            async function removeFruit(){
                await AsyncStorage.removeItem("fruit")
                setFruit("")
            }
        
    return(
        <View style= {myStyles.container}>
              <Text style={myStyles.title}>🍎 Fruit</Text>
            {/* {เเสดงสิ่งที่บันทึก} */}
            <Text style={myStyles.result}>Fruit : {fruit}</Text>

            {/* รับข้อความ*/}
            <TextInput style ={myStyles.input} value={text} onChangeText={SetText}/>
            {/* ปุ่มบันทึก */}
            <TouchableOpacity style={myStyles.saveBtn} onPress={saveFruit}>
                <Text>บันทึก</Text>
            </TouchableOpacity>
            {/* ปุ่มลบ */}
           <TouchableOpacity style={myStyles.deleteBtn} onPress={removeFruit}>
            <Text>ลบ</Text>
            </TouchableOpacity> 
        </View>

    )
}

const myStyles = StyleSheet.create({
    container:{
        flex:1, 
        justifyContent:"center",
        alignItems:"center"
        
    },
    input:{
    borderWidth:1,
    borderColor:"#ffb3b3",
    width:"80%",
    borderRadius:15,
    padding:10,
    backgroundColor:"#ffffff",
    marginBottom:15,
    },
     title:{
    fontSize:24,
    fontWeight:"900",
    color:"#ff6b6b",
    marginBottom:10,
  },

  result:{
    fontSize:16,
    fontWeight:"700",
    color:"#8ac926",
    marginBottom:15,
  },
saveBtn:{
    backgroundColor:"#ff6b6b",
    width:"80%",
    paddingVertical:12,
    borderRadius:20,
    alignItems:"center",
    marginBottom:10,
    borderWidth:2,
    borderColor:"#ff3b3b",
  },

  deleteBtn:{
    backgroundColor:"#8ac926",
    width:"80%",
    paddingVertical:12,
    borderRadius:20,
    alignItems:"center",
    borderWidth:2,
  borderColor:"#5aa000",
  },

  btnText:{
    color:"#ffffff",
    fontSize:16,
    fontWeight:"700",
  },
})