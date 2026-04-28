import { ActivityIndicator } from 'react-native';
import GatoCard from './Components/GatoCard';
import { useGatos } from './Components/Interacao';
import { View, Text, Image, TouchableOpacity } from 'react-native';

export default function Index() {
  const { gatoAtual, adotar, pular } = useGatos();

  if (!gatoAtual) return <ActivityIndicator />;

  return (
    <View style={{ flex: 1, backgroundColor: '#f2f2f2' }}>
      <Text
        style={{
          textAlign: 'center',
          fontSize: 24,
          fontWeight: 'bold',
          marginTop: 100
        }}
      >
        🐱 Adote um Gatinho 🐱
      </Text>

      <GatoCard
       gato={gatoAtual}
       onAdotar={adotar}
        onPular={pular}
      />
   </View>
  );
}