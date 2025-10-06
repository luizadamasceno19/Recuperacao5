import React, { useState } from "react";
import {
    Text,
    View,
    Image,
    TextInput,
    Alert,
    ActivityIndicator,
    TouchableOpacity
} from 'react-native';

import { style } from './styles';
import Logo from '../../assets/logo.png';
import { MaterialIcons } from '@expo/vector-icons';
import { themas } from '../../global/themes'; // Se for um erro de digitação, troque por "themes"

export default function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);

    async function getLogin() {
        if (!email || !password) {
            return Alert.alert('Atenção', 'Informe os campos obrigatórios!');
        }

        setLoading(true);

        // Simulação de login com delay
        setTimeout(() => {
            const validEmail = 'caio.nerd@gmail.com';
            const validPassword = '123456';

            if (email === validEmail && password === validPassword) {
                Alert.alert('Sucesso', 'Logado com sucesso!');
            } else {
                Alert.alert('Erro', 'Usuário não encontrado!');
            }

            setLoading(false);
        }, 3000);
    }

    return (
        <View style={style.container}>
            {/* Topo com logo e texto de boas-vindas */}
            <View style={style.boxTop}>
                <Image
                    source={Logo}
                    style={style.logo}
                    resizeMode="contain"
                />
                <Text style={style.text}>Bem-vindo de volta!</Text>
            </View>

            {/* Campos de entrada */}
            <View style={style.boxMid}>
                <Text style={style.titleInput}>ENDEREÇO E-MAIL</Text>
                <View style={style.boxInput}>
                    <TextInput
                        style={style.input}
                        value={email}
                        onChangeText={setEmail}
                        keyboardType="email-address"
                        autoCapitalize="none"
                    />
                    <MaterialIcons
                        name='email'
                        size={20}
                        color={themas.colors.gray}
                    />
                </View>

                <Text style={style.titleInput}>SENHA</Text>
                <View style={style.boxInput}>
                    <TextInput
                        style={style.input}
                        value={password}
                        onChangeText={setPassword}
                        secureTextEntry
                    />
                    <MaterialIcons
                        name='remove-red-eye'
                        size={20}
                        color={themas.colors.gray}
                    />
                </View>
            </View>

            {/* Botão de login */}
            <View style={style.boxBottom}>
                <TouchableOpacity style={style.button} onPress={getLogin}>
                    {loading ? (
                        <ActivityIndicator color="#FFF" size="small" />
                    ) : (
                        <Text style={style.textButton}>Entrar</Text>
                    )}
                </TouchableOpacity>
            </View>

            {/* Rodapé com link de cadastro */}
            <Text style={style.textButton}>
                Não tem conta?{' '}
                <Text style={{ color: themas.colors.primary }}>
                    Cadastre-se
                </Text>
            </Text>
        </View>
    );
}
