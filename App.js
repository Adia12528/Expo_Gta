import React, { useEffect, useRef, useState } from "react";
import { BackHandler, PermissionsAndroid, Platform, StyleSheet, View, Text } from "react-native";
import { WebView } from "react-native-webview";
import { Asset } from "expo-asset";
import { StatusBar } from "expo-status-bar";
import { useKeepAwake } from "expo-keep-awake";
import * as NavigationBar from "expo-navigation-bar";
import * as ScreenOrientation from "expo-screen-orientation";

/* Put your Render multiplayer URL here, e.g. "wss://your-app.onrender.com/ws" (optional; can also be typed in the Online screen). */
const GAME_SERVER = "";

export default function App() {
  useKeepAwake();
  const web = useRef(null);
  const [uri, setUri] = useState(null);
  const [err, setErr] = useState("");

  useEffect(() => {
    (async () => {
      try {
        const a = Asset.fromModule(require("./assets/game.html"));
        await a.downloadAsync();
        setUri(a.localUri || a.uri);
      } catch (e) { setErr(String(e)); }
      try { await ScreenOrientation.lockAsync(ScreenOrientation.OrientationLock.LANDSCAPE); } catch {}
      if (Platform.OS === "android") {
        try { await NavigationBar.setVisibilityAsync("hidden"); } catch {}
        try { await NavigationBar.setBehaviorAsync("overlay-swipe"); } catch {}
        try { await PermissionsAndroid.request(PermissionsAndroid.PERMISSIONS.RECORD_AUDIO); } catch {}
      }
    })();
    const sub = BackHandler.addEventListener("hardwareBackPress", () => {
      web.current && web.current.injectJavaScript(
        "window.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape',code:'Escape',bubbles:true}));true;");
      return true; /* back = pause menu, never closes the game by accident */
    });
    return () => sub.remove();
  }, []);

  return (
    <View style={styles.root}>
      <StatusBar hidden />
      {uri ? (
        <WebView
          ref={web}
          source={{ uri }}
          style={styles.web}
          originWhitelist={["*"]}
          javaScriptEnabled
          domStorageEnabled
          allowFileAccess
          allowFileAccessFromFileURLs
          allowUniversalAccessFromFileURLs
          mixedContentMode="always"
          mediaPlaybackRequiresUserAction={false}
          allowsInlineMediaPlayback
          mediaCapturePermissionGrantType="grant"
          androidLayerType="hardware"
          overScrollMode="never"
          bounces={false}
          scrollEnabled={false}
          setSupportMultipleWindows={false}
          injectedJavaScriptBeforeContentLoaded={`window.__OW_SERVER=${JSON.stringify(GAME_SERVER)};true;`}
          onMessage={(e) => {
            const m = e.nativeEvent.data;
            if (m === "orient:landscape") ScreenOrientation.lockAsync(ScreenOrientation.OrientationLock.LANDSCAPE).catch(() => {});
            else if (m === "orient:auto") ScreenOrientation.lockAsync(ScreenOrientation.OrientationLock.LANDSCAPE).catch(() => {});
          }}
        />
      ) : (
        <Text style={styles.msg}>{err || "Loading Open World…"}</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: "#000", justifyContent: "center" },
  web: { flex: 1, backgroundColor: "#000" },
  msg: { color: "#fff", textAlign: "center" },
});
