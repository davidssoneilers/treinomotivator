import { generatorExecuse } from "@/services/ia/generator";
import { motivatorStyles } from "@/styles/motivator";
import React, { useState, useEffect } from "react";
import { StatusBar, Text, TextInput, TouchableOpacity, View, Alert } from "react-native";
import { Feather, MaterialCommunityIcons } from '@expo/vector-icons';
import { Audio } from 'expo-av';
import { useRouter } from "expo-router";

const somMotivacao = require('../assets/images/sounds/motivator.wav');
const styles = motivatorStyles;

export default function Index() {
    const [excuse, setExcuse] = useState('');
    const [isLoading, setLoading] = useState(false);
    const [sound, setSound] = useState<Audio.Sound | undefined>(undefined);
    const [isPlaying, setIsPlaying] = useState(false); // Novo estado para Play/Pause
    const router = useRouter(); 
    
    // Função unificada para Play, Pause e Replay
    const togglePlaySound = async () => {
        if (!sound) {
            // Se o som não estiver carregado, carrega e toca
            try {
                const { sound: newSound } = await Audio.Sound.createAsync(somMotivacao, { shouldPlay: true });
                setSound(newSound);
                setIsPlaying(true);
                
                // Adiciona listener para resetar o estado quando o som terminar
                newSound.setOnPlaybackStatusUpdate((status) => {
                    if (status.isLoaded && status.didJustFinish) {
                        setIsPlaying(false);
                        // Opcional: Descarregar o som ou parar
                        newSound.stopAsync();
                    }
                });
            } catch (error) {
                console.error('Erro ao carregar e tocar o áudio:', error);
            }
        } else if (isPlaying) {
            // Se estiver tocando, pausa
            await sound.pauseAsync();
            setIsPlaying(false);
        } else {
            // Se estiver pausado, retoma
            const status = await sound.getStatusAsync();
            if (status.isLoaded) {
                if (status.positionMillis === status.durationMillis) {
                    // Se estiver no fim, reinicia (Replay)
                    await sound.replayAsync();
                } else {
                    // Se estiver pausado, toca
                    await sound.playAsync();
                }
                setIsPlaying(true);
            }
        }
    };


    useEffect(() => {
        // Limpeza: Descarrega o som quando o componente for desmontado
        return sound 
            ? () => {
                sound.unloadAsync();
            }
            : undefined;
    }, [sound]);


    const handlePress = async () => {

        if (excuse.length < 3) {
            Alert.alert("Atenção", "Mensagem muito curta!")
            return;
        }
        
        // Se estiver tocando, pausa o som antes de gerar a motivação
        if (isPlaying && sound) {
            await sound.pauseAsync();
            setIsPlaying(false);
        }

        setLoading(true)
        const treinar = await generatorExecuse(excuse);
        setLoading(false);

        if (treinar && treinar.length > 0) {
            
            router.push({ pathname: '/treinar', params: { answer: treinar } });
        } else {
            
            Alert.alert("Ops!", "A motivação falhou, mas sua vontade não! Tente novamente.");
        }
    }

    return (
        <View style={styles.container}>
            <StatusBar barStyle="dark-content"></StatusBar>

            <View style={styles.titleContainer}>
                <MaterialCommunityIcons
                    name="weight-lifter"
                    size={styles.icon.fontSize}
                    color={styles.title.color}
                    style={styles.icon}
                />
                <Text style={styles.title}>Antes de começar ouça essa mensagem</Text>
            </View>

            <View style={styles.soundButtonArea}>
                <TouchableOpacity
                    onPress={togglePlaySound} // Chama a nova função de toggle
                    style={styles.soundButton}
                >
                    <Feather 
                        name={isPlaying ? "pause" : "play"} // Ícone dinâmico
                        size={24} 
                        color={styles.title.color} 
                    />
                </TouchableOpacity>
            </View>

            <Text style={styles.subtitle}> "'você é o seu maior incentivador'."</Text>
            <TextInput
                value={excuse}
                onChangeText={setExcuse}
                style={styles.input}
                placeholder="Escreva sua falta de motivação ..."
            />
            <TouchableOpacity style={styles.button} onPress={handlePress} disabled={isLoading}>
                <Text style={styles.button_text}>{isLoading ? "Carregando ..." : "Gerar MOTIVATOR!"}</Text>
            </TouchableOpacity>

        </View>
    );
}