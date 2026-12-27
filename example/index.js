import {registerRootComponent} from 'expo';
import {SafeAreaProvider, SafeAreaView} from 'react-native-safe-area-context';
import App from './App';

registerRootComponent(() => (
  <SafeAreaProvider>
    <SafeAreaView style={{flex: 1, backgroundColor: '#0E1A2B'}}>
      <App />
    </SafeAreaView>
  </SafeAreaProvider>
));
