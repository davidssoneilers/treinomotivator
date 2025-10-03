import { resultStyles } from "@/styles/result";
import React from "react";
import { View, Text, ScrollView, TouchableOpacity, Alert } from "react-native";
import { Feather } from '@expo/vector-icons';
import * as Clipboard from 'expo-clipboard';
import { useLocalSearchParams, useRouter } from "expo-router";


const styles = resultStyles;

export default function Result() {
    const params = useLocalSearchParams();
    const router = useRouter();
    const answer = params.answer as string;

    if (!answer) {
        return (
            <View style={styles.container}>
                <Text style={{ marginTop: 50, textAlign: 'center' }}>Nenhuma mensagem motivacional encontrada. Volte e tente novamente!</Text>
                <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
                    <Text style={styles.button_text}>Voltar</Text>
                </TouchableOpacity>
            </View>
        );
    }

    const copyToClipboard = async () => {
        await Clipboard.setStringAsync(answer);
        Alert.alert('Sucesso!', 'Motivação copiada! AGORA É COM VC!!');
    }

    return (
        <View style={styles.container}>
            <View style={styles.card}>
                <View style={styles.cardHeader}>
                    <Text style={styles.card_title}>Seu Motivator é:</Text>
                    <TouchableOpacity onPress={copyToClipboard} style={styles.copyButton}>
                        <Feather name="copy" size={16} color="#FF6B6B" />
                        <Text style={styles.copyButtonText}>Copiar</Text>
                    </TouchableOpacity>
                </View>

                <ScrollView
                    style={styles.scroll_area}
                    contentContainerStyle={{ paddingBottom: 20 }}
                >
                    {answer.split('\n').map((line, index) => (
                        <Text key={index} style={styles.card_text}>
                            {line}
                        </Text>
                    ))}
                </ScrollView>
            </View>

            {/* Botão para voltar ao Motivator */}
            <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
                <Text style={styles.button_text}>Tudo pronto! Voltar para a Tela Inicial</Text>
            </TouchableOpacity>
        </View>
    );
}