import { useEffect, useState } from 'react';
import { View, Text, FlatList, StyleSheet, ActivityIndicator } from 'react-native';
import { supabaseConnect } from '../supabaseClient/connection.js';

export default function Tela() {
  const [clientes, setClientes] = useState([]);
  const [carregando, setCarregando] = useState(true);

  // Função que busca os dados no Supabase
  async function buscarClientes() {
    try {
      setCarregando(true);
      const { data, error } = await supabaseConnect
        .from('Clientes')
        .select('*');

      if (error) {
        console.error('Erro ao acessar a tabela Clientes:', error.message);
      } else {
        setClientes(data); 
      }
    } catch (err) {
      console.error('Erro inesperado:', err);
    } finally {
      setCarregando(false); 
    }
  }

  useEffect(() => {
    buscarClientes();
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Lista de Clientes</Text>

      {carregando ? (
        <ActivityIndicator size="large" color="#0066cc" />
      ) : (
        <FlatList
          data={clientes}
          keyExtractor={(item, index) => (item.id ? item.id.toString() : index.toString())}
          ListEmptyComponent={<Text style={styles.vazio}>Nenhum cliente encontrado.</Text>}
          renderItem={({ item }) => (
            <View style={styles.card}>
              {/* ATENÇÃO: Troque 'nome' e 'email' pelos nomes exatos das colunas da sua tabela no Supabase */}
              <Text style={styles.nomeCliente}>{item.nome || 'Sem nome'}</Text>
              <Text style={styles.detalheCliente}>{item.email || JSON.stringify(item)}</Text>
            </View>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f4f6f8',
    padding: 16,
  },
  titulo: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#1a1a1a',
    marginBottom: 16,
  },
  card: {
    backgroundColor: '#ffffff',
    padding: 16,
    borderRadius: 10,
    marginBottom: 12,
    elevation: 2, // Sombra no Android
    shadowColor: '#000', // Sombra no iOS
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  nomeCliente: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  detalheCliente: {
    fontSize: 14,
    color: '#666',
    marginTop: 4,
  },
  vazio: {
    textAlign: 'center',
    color: '#888',
    marginTop: 20,
  },
});