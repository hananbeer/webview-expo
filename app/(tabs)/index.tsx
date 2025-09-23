import WebViewComponent from '@/components/webview';
import { StyleSheet } from 'react-native';

export default function HomeScreen() {
  return (
    <WebViewComponent 
      url="https://f6eda87860a2.ngrok-free.app" 
      style={styles.webview}
    />
  );
}

const styles = StyleSheet.create({
  webview: {
    flex: 1,
  },
});
