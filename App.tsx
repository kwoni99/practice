import {
  ActivityIndicator,
  Button,
  Image,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import styled from 'styled-components/native';

const Card = styled.View`
  background-color: #5100ffff
  
`;

const App = () => {
  return (
    <View>
      <Text></Text>
      <View
        style={{
          backgroundColor: '#c98888ff',
          padding: '5%',
          margin: '5%',
          borderRadius: 15,
        }}
      >
        <Text style={{ fontSize: 22 }}>한국공학대학교</Text>
        <Text>2022148029</Text>
      </View>
    </View>
  );
};

export default App;
