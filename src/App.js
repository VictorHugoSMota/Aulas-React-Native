import React, {Component} from "react";
import {View, Text, Button} from "react-native"

class App extends Component{

constructor(props){
  super(props);
  this.state= {
    nome: ""
  };

this.entrar = this.entrar.bind(this);

}
entra(texto){
  this.setState({nome: texto});
}


  render(){
    return (
      <View style={StyleSheet.container}>
        <Text style={[styles.texto, { fontSize: 40 }]}>Meu Primero App</Text>
        <Button title="Entrar" onPress={() => this.entrar("Algum coisa")} />
        <Text style>{this.state.nome}</Text>
      </View>
    );
  }
}

const styles = StyleSheet.creat({
  container:{
    flex: 1,
    justifyContent: "center",
    backgroundcolor: "#86cce9"
  },
  text:{
    color: "#fff",
    fontSize: 20,
    fontWeight: "bold"
  }
})

export default App;