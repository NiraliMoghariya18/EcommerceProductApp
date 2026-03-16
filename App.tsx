import StackNavigation from './src/navigation/StackNavigator';
import { NavigationContainer } from '@react-navigation/native';
import { ThemeProvider } from './src/utils/themeContext';

function App() {
  return (
    <ThemeProvider>
      <NavigationContainer>
        <StackNavigation />
      </NavigationContainer>
    </ThemeProvider>
  );
}

export default App;
