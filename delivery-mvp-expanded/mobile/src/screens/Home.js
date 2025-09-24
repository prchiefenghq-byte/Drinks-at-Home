import React, {useEffect, useState} from 'react';
import { View, Text, FlatList, TouchableOpacity } from 'react-native';
import API from '../api';

export default function Home({ navigation }){
  const [stores, setStores] = useState([]);
  useEffect(()=>{ API.get('/stores').then(r=>setStores(r.data)).catch(()=>{}); },[]);
  return (
    <View style={{flex:1,padding:16}}>
      <Text style={{fontSize:20, marginBottom:8}}>Stores</Text>
      <FlatList data={stores} keyExtractor={i=>String(i.id)} renderItem={({item})=>(
        <TouchableOpacity onPress={()=>navigation.navigate('OrderTracking',{ orderId: 1 })} style={{padding:12, borderWidth:1, marginBottom:8}}>
          <Text style={{fontSize:16}}>{item.name}</Text>
          <Text>{item.address}</Text>
        </TouchableOpacity>
      )} />
    </View>
  );
}
