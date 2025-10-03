import React from 'react';
import { View, Text, TouchableOpacity, StatusBar } from 'react-native';
// Link do expo-router para navegação
import { Link } from 'expo-router'; 
import { MaterialCommunityIcons } from '@expo/vector-icons';
// Ajuste o path se necessário para onde você salvou o arquivo styles/home.ts
import { homeStyles } from '../styles/home'; 

export default function HomeScreen() {
  return (
    <View style={homeStyles.container}>
        <StatusBar barStyle="dark-content"></StatusBar>
        <MaterialCommunityIcons 
            name="arm-flex-outline" 
            size={80} 
            color="#FF6B6B" // Cor de destaque
            style={homeStyles.icon}
        />
        <Text style={homeStyles.welcomeText}>
            Bem-vindo ao Treino Motivator!
        </Text>
        <Text style={homeStyles.subtitle}>
            Pronto para um desafio? Clique abaixo para encontrar sua motivação!
        </Text>

        {/* O 'href="/"' navega para o arquivo 'index.tsx' (o Motivator) */}
        <Link 
            href="/" 
            asChild 
        >
            <TouchableOpacity style={homeStyles.button}>
                <Text style={homeStyles.buttonText}>INICIAR MOTIVATOR 💪</Text>
            </TouchableOpacity>
        </Link>
    </View>
  );
}
