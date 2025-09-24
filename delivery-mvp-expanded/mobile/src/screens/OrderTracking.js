import React, {useEffect, useState} from 'react';
import { View, Text } from 'react-native';
import API from '../api';

export default function OrderTracking({ route }){
  const { orderId } = route.params || { orderId: 1 };
  const [tracking, setTracking] = useState(null);
  useEffect(()=>{
    let t = setInterval(async ()=>{
      try{
        const res = await API.get(`/tracking/${orderId}`);
        setTracking(res.data);
      }catch(e){}
    }, 5000);
    return ()=>clearInterval(t);
  },[]);
  return (
    <View style={{flex:1, padding:16}}>
      <Text style={{fontSize:18}}>Order Tracking (#{orderId})</Text>
      <Text>Status: (from backend)</Text>
      {tracking ? <Text>Last: {tracking.lat}, {tracking.lng} @ {tracking.timestamp}</Text> : <Text>No tracking yet</Text>}
    </View>
  );
}
