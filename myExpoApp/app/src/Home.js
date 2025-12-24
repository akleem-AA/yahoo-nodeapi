import { useEffect } from 'react';
import { Button, ScrollView, Text, View } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import ChartIframe from './ChartIframe';
import { addOrder, removeOrder } from './redux/ordersSlice';


export default function Home() {
  const dispatch = useDispatch();
  const orders = useSelector(state => state.orders);

  // Dummy Google JWT
  const token = 'dummy-google-jwt';

  useEffect(() => {
    const listener = event => {
        console.log("Received message:", event.data);
      if (event.data.type === 'MARK_ORDER') {
        dispatch(addOrder(event.data.payload));
      }
      if (event.data.type === 'LOGOUT') {
        alert('Iframe auth failed');
      }
    };

    window.addEventListener('message', listener);
    return () => window.removeEventListener('message', listener);
  }, []);

  return (
    <ScrollView style={{ padding: 20 }}>
      <Text style={{ fontSize: 22 }}>📦 Expo Container App</Text>

      <ChartIframe token={token} />

      <Text style={{ marginTop: 20, fontSize: 18 }}>
        📌 Marked Orders
      </Text>

      {orders?.map((o, i) => (
        <View key={i} style={{ flexDirection: 'row', marginVertical: 5 }}>
          <Text style={{ flex: 1 }}>Price: {o.price}</Text>
          <Button
            title="Delete"
            onPress={() => dispatch(removeOrder(o.price))}
          />
        </View>
      ))}
    </ScrollView>
  );
}
