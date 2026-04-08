import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { Picker } from '@react-native-picker/picker';

export default function App() {
  const [produto, setProduto] = useState('');
  const [bebida, setBebida] = useState('');

  const produtos = {
    Hamburguer: {
      nome: 'Hambúrguer',
      preco: 20,
      imagem:
        'https://cdn-icons-png.flaticon.com/512/877/877951.png',
    },
    Pizza: {
      nome: 'Pizza',
      preco: 30,
      imagem:
        'https://cdn-icons-png.flaticon.com/512/3132/3132693.png',
    },
    HotDog: {
      nome: 'Hot Dog',
      preco: 15,
      imagem:
        'https://cdn-icons-png.flaticon.com/512/5787/5787016.png',
    },
  };

  const bebidas = {
    Refrigerante: {
      nome: 'Refrigerante',
      preco: 8,
      imagem:
        'https://cdn-icons-png.flaticon.com/512/2405/2405479.png',
    },
    Suco: {
      nome: 'Suco',
      preco: 7,
      imagem:
        'https://cdn-icons-png.flaticon.com/512/590/590685.png',
    },
    Agua: {
      nome: 'Água',
      preco: 5,
      imagem:
        'https://cdn-icons-png.flaticon.com/512/824/824239.png',
    },
  };

  const precoProduto = produto ? produtos[produto].preco : 0;
  const precoBebida = bebida ? bebidas[bebida].preco : 0;
  const total = precoProduto + precoBebida;

const confirmarPedido = () => {
  if (!produto || !bebida) {
    if (typeof window !== 'undefined') {
      window.alert('Selecione um produto e uma bebida.');
    } else {
      Alert.alert('Atenção', 'Selecione um produto e uma bebida.');
    }
    return;
  }

  const mensagem = `Produto: ${produtos[produto].nome}\nBebida: ${bebidas[bebida].nome}\nTotal: R$ ${total},00`;

  if (typeof window !== 'undefined') {
    window.alert(mensagem);
  } else {
    Alert.alert('Pedido confirmado', mensagem);
  }
};
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.titulo}>Pedido Lanchonete</Text>

      <Text style={styles.label}>Escolha o produto:</Text>
      <View style={styles.pickerContainer}>
        <Picker
          selectedValue={produto}
          onValueChange={(itemValue) => setProduto(itemValue)}
        >
          <Picker.Item label="Selecione um produto..." value="" />
          <Picker.Item label="Hambúrguer" value="Hamburguer" />
          <Picker.Item label="Pizza" value="Pizza" />
          <Picker.Item label="Hot Dog" value="HotDog" />
        </Picker>
      </View>

      {produto ? (
        <View style={styles.card}>
          <Image
            source={{ uri: produtos[produto].imagem }}
            style={styles.imagem}
          />
          <Text style={styles.itemTexto}>
            {produtos[produto].nome} - R$ {produtos[produto].preco},00
          </Text>
        </View>
      ) : null}

      <Text style={styles.label}>Escolha a bebida:</Text>
      <View style={styles.pickerContainer}>
        <Picker
          selectedValue={bebida}
          onValueChange={(itemValue) => setBebida(itemValue)}
        >
          <Picker.Item label="Selecione uma bebida..." value="" />
          <Picker.Item label="Refrigerante" value="Refrigerante" />
          <Picker.Item label="Suco" value="Suco" />
          <Picker.Item label="Água" value="Agua" />
        </Picker>
      </View>

      {bebida ? (
        <View style={styles.card}>
          <Image
            source={{ uri: bebidas[bebida].imagem }}
            style={styles.imagem}
          />
          <Text style={styles.itemTexto}>
            {bebidas[bebida].nome} - R$ {bebidas[bebida].preco},00
          </Text>
        </View>
      ) : null}

      <View style={styles.resumo}>
        <Text style={styles.resumoTitulo}>Pedido:</Text>
        <Text style={styles.resumoTexto}>
          {produto ? produtos[produto].nome : 'Nenhum produto selecionado'}
        </Text>
        <Text style={styles.resumoTexto}>
          {bebida ? bebidas[bebida].nome : 'Nenhuma bebida selecionada'}
        </Text>
        <Text style={styles.total}>Total: R$ {total},00</Text>
      </View>

      <TouchableOpacity style={styles.botao} onPress={confirmarPedido}>
        <Text style={styles.botaoTexto}>Confirmar pedido</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: '#fff8f0',
    padding: 20,
    justifyContent: 'center',
  },
  titulo: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#d35400',
    textAlign: 'center',
    marginBottom: 20,
  },
  label: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 8,
    color: '#2c3e50',
  },
  pickerContainer: {
    backgroundColor: '#fefefe',
    borderWidth: 1,
    borderColor: '#dcdcdc',
    borderRadius: 10,
    marginBottom: 20,
    overflow: 'hidden',
  },
  card: {
    alignItems: 'center',
    backgroundColor: '#fdebd0',
    padding: 15,
    borderRadius: 12,
    marginBottom: 20,
  },
  imagem: {
    width: 90,
    height: 90,
    marginBottom: 10,
  },
  itemTexto: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#6e2c00',
  },
  resumo: {
    backgroundColor: '#eafaf1',
    padding: 20,
    borderRadius: 12,
    marginTop: 10,
    marginBottom: 20,
  },
  resumoTitulo: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#1e8449',
  },
  resumoTexto: {
    fontSize: 18,
    marginBottom: 5,
    color: '#145a32',
  },
  total: {
    fontSize: 20,
    fontWeight: 'bold',
    marginTop: 10,
    color: '#0b5345',
  },
  botao: {
    backgroundColor: '#e67e22',
    padding: 15,
    borderRadius: 12,
    alignItems: 'center',
  },
  botaoTexto: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
});