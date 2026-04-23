import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Image,
  ActivityIndicator,
} from 'react-native';

export default function MenuScreen({ onGoToProfile }) {
  const [moedas, setMoedas] = useState([]);
  const [loading, setLoading] = useState(false);
  const [ultimaAtualizacao, setUltimaAtualizacao] = useState('');

const buscarCotacoes = async () => {
  try {
    setLoading(true);

    const response = await fetch('https://economia.awesomeapi.com.br/json/all');
    const data = await response.json();

    const lista = Object.values(data)
      .filter(item => item.codein === 'BRL' && item.bid) 
      .map((item) => ({
        id: item.code,
        nome: item.name,
        valor: parseFloat(item.bid),
        bandeira: `https://flagcdn.com/w40/${item.code.slice(0,2).toLowerCase()}.png`,
      }));

    setMoedas(lista);

    const agora = new Date();
    setUltimaAtualizacao(agora.toLocaleString());

  } catch (error) {
    console.log(error);
    alert('Erro ao buscar cotações');
  } finally {
    setLoading(false);
  }
};

  useEffect(() => {
    buscarCotacoes();
  }, []);

  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <Image source={{ uri: item.bandeira }} style={styles.bandeira} />

      <View style={{ flex: 1 }}>
        <Text style={styles.nome}>{item.nome}</Text>
        <Text style={styles.codigo}>{item.id}/BRL</Text>
      </View>

      <Text style={styles.valor}>
        R$ {item.valor.toFixed(2)}
      </Text>
    </View>
  );

  return (
    <View style={styles.container}>
        <View style={styles.header}>
  <Text style={styles.titulo}>Cotação de Moedas</Text>

  <TouchableOpacity onPress={onGoToProfile} style={styles.botaoPerfilHeader}>
     <Image source={require('../assets/user.png')} style={styles.iconePerfil} /> 
  </TouchableOpacity>
</View>
      <Text style={styles.subtitulo}>
        Última atualização: {ultimaAtualizacao}
      </Text>

      {loading ? (
        <ActivityIndicator size="large" />
      ) : (
        <FlatList
          data={moedas}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
        />
      )}

      <TouchableOpacity style={styles.botao} onPress={buscarCotacoes}>
        <Text style={styles.textoBotao}>Atualizar Cotações</Text>
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f5f5f5',
  },
  titulo: {
    fontSize: 26,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 10,
  },
  subtitulo: {
    textAlign: 'center',
    marginBottom: 20,
    color: '#555',
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
    elevation: 2,
  },
  bandeira: {
    width: 40,
    height: 30,
    marginRight: 10,
  },
  nome: {
    fontWeight: 'bold',
  },
  codigo: {
    color: '#777',
  },
  valor: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  botao: {
    backgroundColor: '#111',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 10,
  },
  textoBotao: {
    color: '#fff',
    fontWeight: 'bold',
  },
  botaoPerfil: {
  backgroundColor: '#4a90e2',
  padding: 15,
  borderRadius: 10,
  alignItems: 'center',
  marginTop: 10,
},

textoBotaoPerfil: {
  color: '#fff',
  fontWeight: 'bold',
},
header: {
  flexDirection: 'row',
  justifyContent: 'space-between',
  alignItems: 'center',
  marginBottom: 10,
},

botaoPerfilHeader: {
  padding: 5,
},

textoPerfil: {
  fontWeight: 'bold',
  color: '#111',
},

iconePerfil: {
  width: 30,
  height: 30,
  borderRadius: 15,
}
});