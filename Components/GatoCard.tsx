import { View, Text, Image, TouchableOpacity } from 'react-native';
import { nomesGatos } from './Gatos';

type Gato = {
  id: string;
  url: string;
  nome?: string;
  breeds?: {
    name: string;
  }[];
  cor?: string;
  petisco?: string;
};

type Props = {
  gato: Gato;
  onAdotar: () => void;
  onPular: () => void;
};

export default function GatoCard({ gato, onAdotar, onPular }: Props) {
  return (
    <View style={{
      flex: 1,
      padding: 20,
      justifyContent: 'center'
    }}>
      
      {/* CARD */}
      <View style={{
        backgroundColor: '#ff0077',

        borderRadius: 20,
        padding: 15,
        shadowColor: '#000',
        shadowOpacity: 0.2,
        shadowRadius: 10,
        elevation: 5
      }}>
        
        <Image
          source={{ uri: gato.url }}
          style={{
            width: '100%',
            height: 300,
            borderRadius: 15
          }}
        />

        <Text style={{ color: '#fff', fontWeight: 'bold', fontSize: 22, marginTop: 10 }}>
          {nomesGatos[Math.floor(Math.random() * nomesGatos.length)] || gato.breeds?.[0]?.name || 'Gatinho Sem Nome'}
        </Text>

        <Text style={{ color: '#fff', fontWeight: 'bold', fontSize: 12, marginTop: 10 }}>
          🎨 Cor: {gato.cor}
        </Text>
        <Text style={{ color: '#fff', fontWeight: 'bold', fontSize: 12, marginTop: 10 }}>
          🍗 Petisco Favorito: {gato.petisco}
        </Text>

        {/* BOTÕES */}
        <View style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          marginTop: 20
        }}>
          
          <TouchableOpacity
            onPress={onPular}
            style={{
              backgroundColor: '#341414',
              padding: 15,
              borderRadius: 10,
              width: '45%',
              alignItems: 'center'
            }}
          >
            <Text style={{ color: '#fff', fontWeight: 'bold' }}>
              ❌ Pular
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={onAdotar}
            style={{
              backgroundColor: '#4CAF50',
              padding: 15,
              borderRadius: 10,
              width: '45%',
              alignItems: 'center'
            }}
          >
            <Text style={{ color: '#fff', fontWeight: 'bold' }}>
              ❤️ Adotar
            </Text>
          </TouchableOpacity>

        </View>
      </View>
    </View>
  );
}