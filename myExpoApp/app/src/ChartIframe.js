import { useRef } from "react";
import { Platform, View } from "react-native";

export default function ChartIframe({ token }) {
  const ref = useRef(null);

  const onLoad = () => {
    ref.current.contentWindow.postMessage({ type: "AUTH", token }, "*");
    //expo to iframe
    console.log("Iframe loaded, sent AUTH message");
  };

  return (
    <View style={{ height: 400, marginTop: 20 }}>
      {Platform.OS === "web" ?  (
          <iframe
            ref={ref}
            src="http://localhost:3000"
            width="100%"
            height="100%"
            onLoad={onLoad}
            style={{ borderWidth: 0 }}
          />
        ) : (
          <View style={{ flex: 1,  }} >
            <Text style={{ color: "#fff" }}>This is a mobile view</Text>
          </View>
        )}
    </View>
  );
}
