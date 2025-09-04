import { ScrollView, View, Text, Image, TextInput, TouchableOpacity} from "react-native";
import React, {useState} from 'react';
import {styles} from './styles';

const App = () => {
  const [emailField, setEmailField] = useState<string>('');
  const [passwordField, setPasswordField] = useState<string>('');
  const handleForgetButton = ()=>{
    
  }
  const handleLoginButton = ()=>{
    alert(emailField);
    alert(passwordField);
  }
  const handleSingUpButton = ()=>{
    
  }
  return (
    <ScrollView style={styles.scrollView}>
      <View style={styles.container}>
        <Image source={require('./assets/espiLogo.png')} style={styles.logo}/>
        <Text style={styles.h1}>Sistema de Login</Text>
        <Text style={styles.h2}>Bem vindo(a)! Digite seus dados abaixo.</Text>
        <View style={styles.inputArea}>
          <Text style={styles.inputLabel}>E-mail</Text>
          <TextInput
            style={styles.inputField}
            placeholder='Digite seu e-mail'
            placeholderTextColor='#9fa3a6'
            value={emailField}
            onChangeText={t => setEmailField(t)}
            autoCapitalize = "none" //deixar tudo em minusculo
            keyboardType = "email-address" //define tipo de teclado a ser usado
          />
        </View>
        <View style={styles.inputArea}>
          <Text style={styles.inputLabel}>Senha</Text>
          <TextInput
            style={styles.inputField}
            placeholder='Digite sua senha'
            placeholderTextColor='#9fa3a6'
            secureTextEntry
            value={passwordField}
            onChangeText={t => setPasswordField(t)}
          />
        </View>
        <View style={styles.aditionals}>
          <TouchableOpacity onPress={handleForgetButton} style={styles.forgotBtnArea}>
          <Text style={styles.forgotBtnText}>Esqueci minha senha</Text>
          </TouchableOpacity>
        </View>
        <TouchableOpacity onPress={handleLoginButton} style={styles.button}>
          <Text style={styles.buttonText}>Entrar</Text>
        </TouchableOpacity>
        <View style={styles.signUpArea}>
          <Text style={styles.singUpText}>Não tem uma conta?</Text>
          <TouchableOpacity onPress={handleSingUpButton}>
          <Text style={styles.singUpBtnText}>Cadastre-se</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.footerArea}>
          <Text style={styles.footerText}>Criado por Gustavo Reis</Text>
        </View>
      </View>
    </ScrollView>
  );
}

export default App;