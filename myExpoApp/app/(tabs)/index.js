import { useEffect } from 'react';
import { Button, ScrollView, Text, View } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import ChartIframe from '../src/ChartIframe';
import { addOrder, removeOrder } from '../src/redux/ordersSlice';


export default function HomeScreen() {
  const dispatch = useDispatch();
  const orders = useSelector(state => state.orders);

  const token = 'dummy-google-jwt';

  useEffect(() => {
    const handler = event => {
      if (event.data?.type === 'MARK_ORDER') {
        dispatch(addOrder(event.data.payload));
      }
      if (event.data?.type === 'LOGOUT') {
        alert('Iframe auth failed');
      }
    };

    window.addEventListener('message', handler);
    return () => window.removeEventListener('message', handler);
  }, []);

  return (
    <ScrollView style={{ padding: 20 }}>
      <Text style={{ fontSize: 22 }}>📦 Expo Container App</Text>

      <ChartIframe token={token} />

      <Text style={{ fontSize: 18, marginTop: 20 }}>
        📌 Marked Orders
      </Text>

      {orders.map((o, i) => (
        <View
          key={i}
          style={{ flexDirection: 'row', marginVertical: 6 }}
        >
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
