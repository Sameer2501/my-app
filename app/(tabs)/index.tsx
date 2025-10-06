import { Image } from 'expo-image';
import { Platform, StyleSheet,View ,Text, ScrollView} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import AntDesign from '@expo/vector-icons/AntDesign';
import Feather from '@expo/vector-icons/Feather';
import Entypo from '@expo/vector-icons/Entypo';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';

export default function HomeScreen() {
  return (
   <SafeAreaView style={indexStyles.container}>
    <View style={indexStyles.navbar}>
      <View>
        <AntDesign name="bars" size={24} color="white" />
      </View>
      <Text style={indexStyles.text1}>
        FurniBolt
      </Text>
      <View>
        <Feather name="search" size={24} color="white" />
      </View>
      <View>
        <Entypo name="shopping-cart" size={24} color="white" />
      </View>
    </View>
    <ScrollView>
    <Text style={indexStyles.text2}>
      Perfect Furniture
    </Text>
    <Text style={indexStyles.text3}>
      For Your Home
    </Text>
    <Image  style={indexStyles.image} source={require('../../assets/images/hero.webp')} />
    <Text style={indexStyles.text4}>
     Popular Categories
    </Text>
    <ScrollView horizontal={true}>
      <View style={indexStyles.icon}>
      <MaterialCommunityIcons name="sofa" size={44} 
      color="white" />
      </View>
      <View style={indexStyles.icon}>
      <MaterialCommunityIcons name="sofa" size={44} 
      color="white" />
      </View>
      <View style={indexStyles.icon}>
      <MaterialCommunityIcons name="sofa" size={44} 
      color="white" />
      </View>
      <View style={indexStyles.icon}>
      <MaterialCommunityIcons name="sofa" size={44} 
      color="white" />
      </View>
      <View style={indexStyles.icon}>
      <MaterialCommunityIcons name="sofa" size={44} 
      color="white" />
      </View>
      <View style={indexStyles.icon}>
      <MaterialCommunityIcons name="sofa" size={44} 
      color="white" />
      </View>
    </ScrollView>
    <Text style={indexStyles.text4}>
      New Arrival
    </Text>
    <View style={indexStyles.box}>
      <View style={indexStyles.box1}>
        <Image style={indexStyles.image1} source={require('../../assets/images/hero.webp')} />
        <Text style={indexStyles.inside} >
          Two Seater Sofa Bed
        </Text>
        <View style={indexStyles.main}>
          <Text style={indexStyles.inside} >
         $ 80 
        </Text>
      <AntDesign name="plus-circle" size={20} color="white" style={indexStyles.i}/>
        </View>
        
      </View>
      <View style={indexStyles.box1}>
        <Image style={indexStyles.image1} source={require('../../assets/images/hero.webp')} />
        <Text style={indexStyles.inside} >
          Two Seater Sofa Bed
        </Text>
        <View style={indexStyles.main}>
          <Text style={indexStyles.inside} >
         $ 80 
        </Text>
      <AntDesign name="plus-circle" size={20} color="white" style={indexStyles.i}/>
        </View>
      </View>
    </View>
    <View style={indexStyles.box}>
      <View style={indexStyles.box1}>
        <Image style={indexStyles.image1} source={require('../../assets/images/hero.webp')} />
        <Text style={indexStyles.inside} >
          Two Seater Sofa Bed
        </Text>
        <View style={indexStyles.main}>
          <Text style={indexStyles.inside} >
         $ 80 
        </Text>
      <AntDesign name="plus-circle" size={20} color="white" style={indexStyles.i}/>
        </View>
      </View>
      <View style={indexStyles.box1}>
        <Image style={indexStyles.image1} source={require('../../assets/images/hero.webp')} />
        <Text style={indexStyles.inside} >
          Two Seater Sofa Bed
        </Text>
        <View style={indexStyles.main}>
          <Text style={indexStyles.inside} >
         $ 80 
        </Text>
      <AntDesign name="plus-circle" size={20} color="white" style={indexStyles.i}/>
        </View>
      </View>
    </View>
    </ScrollView>

   </SafeAreaView>
  );
}

const indexStyles = StyleSheet.create({
  container:{
    flex:1,

  },
  text1:{
    color:'blue',
    fontSize:20,
    fontWeight:'bold',
  },
  navbar:{
    marginTop:20,
    flexDirection:'row',
    justifyContent:'space-between',
    marginHorizontal:20
  },
  image:{
    width:'100%',
    height:400,
    marginTop:50,
  },
  text2:{
    fontSize:30,
    fontWeight:'bold',
    textAlign:'center',
    marginTop:20,
    color:'white',
    position: 'absolute', 
    top: 140,
    left: 0,
    right: 0,
    zIndex: 1,
  },
  text3:{
    fontSize:30,
    textAlign:'center',
    color:'white',
    position: 'absolute', 
    top: 200,
    left: 0,
    right: 0,
    zIndex: 1,
},
text4:{
  fontSize:20,
  fontWeight:'bold',
  marginTop:20,
  marginLeft:20,
  color:'white',
  marginHorizontal:40,
  marginVertical:30,
},
icon:{
  backgroundColor:'blue',
  padding:10,
  borderRadius:10,
  marginHorizontal:20
},
box:{
display:'flex',
flexDirection:'row',
gap:40,
marginLeft:20,
marginTop:40,

},
box1:{
  height:250,
  width:'43%',
  backgroundColor:'blue',
  borderRadius:10
},
image1:{
  width:'95%',
  height:'60%',
  borderRadius:10,
  marginTop:5,
  marginHorizontal:'auto',
},
inside:{
  color:'white',
  marginTop:15,
  marginLeft:9
},
main:{
  display:'flex',
  flexDirection:'row',
  justifyContent:'space-between',
  marginHorizontal:5
},
i:{
  marginTop:10
}
});
