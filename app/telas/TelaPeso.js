import React, { useState } from "react";
import { View, Text, Image, StyleSheet, Modal, Pressable } from "react-native";
import { useNavigation } from "@react-navigation/native";
import Botao from "../components/Botao";
import Input from "../components/Input";
import Slider from '@react-native-community/slider';

export default function TelaPeso() {
  const navigation = useNavigation();
  const [nome, setNome] = useState("");
  const [altura, setAltura] = useState(1.40);
  const [peso, setPeso] = useState(40.00);
  const [resultado, setResultado] = useState("");
  const [pesoIdeal, setPesoIdeal] = useState("");

  // Estado para controlar a visibilidade do modal
  const [modalVisible, setModalVisible] = useState(false);

  function calcularImc() {
    const alturaNum = parseFloat(altura);
    const pesoNum = parseFloat(peso);

    if (isNaN(alturaNum) || isNaN(pesoNum) || alturaNum === 0 || pesoNum === 0) {
      setResultado("Digite valores válidos para altura e peso.");
      setPesoIdeal("");
      setModalVisible(true); // Abre o modal para mostrar o erro
      return;
    }

    const imc = pesoNum / (alturaNum * alturaNum);
    let classificacao = "";

    if (imc < 18.5) {
      classificacao = "Você está Abaixo do Peso";
    } else if (imc >= 18.5 && imc <= 24.9) {
      classificacao = "Você está no Peso Ideal";
    } else if (imc >= 25 && imc <= 29.9) {
      classificacao = "Você está com Sobrepeso";
    } else if (imc >= 30 && imc <= 34.9) {
      classificacao = "Você está com Obesidade Grau I";
    } else if (imc >= 35 && imc <= 39.9) {
      classificacao = "Você está com Obesidade Grau II (Severa)";
    } else {
      classificacao = "Você está com Obesidade Grau III (Mórbida)";
    }

    const pesoMin = 18.5 * alturaNum * alturaNum;
    const pesoMax = 24.9 * alturaNum * alturaNum;

    // Salvando os resultados nos estados
    setResultado(classificacao);
    setPesoIdeal(`Seu peso ideal está entre ${pesoMin.toFixed(1)}kg e ${pesoMax.toFixed(1)}kg`);
    setModalVisible(true); // Abre o modal para mostrar o resultado
  }

  return (
    <View style={styles.container}>
      <Image
        source={require("../../assets/logo.png")}
        style={styles.logo}
        resizeMode="contain"
      />
      <Text style={styles.nomeSistema}>Meu Peso Ideal</Text>

      <Input placeholder="Nome" value={nome} onChangeText={setNome} />

      <Text style={styles.texto}>Altura: {altura.toFixed(2)}m</Text>
      <Slider 
        style={styles.slider}
        value={altura} 
        onValueChange={setAltura} 
        minimumValue={1.2}
        maximumValue={2.2}
        step={0.01}
      />

      <Text style={styles.texto}>Peso: {peso.toFixed(2)}kg</Text>
      <Slider style={styles.slider}
        value={peso} 
        onValueChange={setPeso} 
        minimumValue={20}
        maximumValue={400}
        step={0.01}
      />
      
      <Botao
        titulo="CALCULAR"
        onPress={calcularImc}
      />

      {/* MODAL */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => {
          setModalVisible(!modalVisible);
        }}
      >
        <View style={modalStyles.centeredView}>
          <View style={modalStyles.modalView}>
            <Text style={modalStyles.modalTitle}>Resultado do IMC</Text>
            <Text style={modalStyles.modalText}>{resultado}</Text>
            <Text style={modalStyles.modalText}>{pesoIdeal}</Text>
            <Pressable
              style={[modalStyles.button, modalStyles.buttonClose]}
              onPress={() => setModalVisible(!modalVisible)}
            >
              <Text style={modalStyles.textStyle}>Fechar</Text>
            </Pressable>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = {
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 20,
    backgroundColor: "#f5f5f5",
  },
  logo: {
    width: 300,
    height: 300,
    alignSelf: "center",
    marginBottom: 10,
  },
  nomeSistema: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#333",
    textAlign: "center",
    marginBottom: 20,
  },
  titulo: {
    fontSize: 24,
    marginBottom: 20,
    textAlign: "center",
    color: "#9c88ff",
  },
  texto: {
      textAlign: 'center',
      fontSize: 16,
      marginTop: 10,
      marginBottom: 5,
  },
  slider: {
      width: '100%',
      height: 40,
  },
  link: {
    color: "#9c88ff",
    textAlign: "center",
    marginTop: 15,
  },
};

const modalStyles = StyleSheet.create({
  centeredView: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 22,
    backgroundColor: 'rgba(0,0,0,0.5)', // Fundo escurecido
  },
  modalView: {
    margin: 20,
    backgroundColor: "white",
    borderRadius: 20,
    padding: 35,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 15,
    textAlign: "center",
  },
  modalText: {
    marginBottom: 15,
    textAlign: "center",
  },
  button: {
    borderRadius: 10,
    padding: 10,
    elevation: 2,
  },
  buttonClose: {
    backgroundColor: "#FCA7BD",
  },
  textStyle: {
    color: "white",
    fontWeight: "bold",
    textAlign: "center",
  },
});