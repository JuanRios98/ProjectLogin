import { View, Text, StyleSheet, TextInput, TouchableOpacity, ImageBackground } from 'react-native'
import React, { useState } from 'react'
import { useRouter } from 'expo-router'
import { MaterialCommunityIcons } from '@expo/vector-icons'


export default function LoginProject() {

    const [name, setName] = useState('')
    const [password, setPassword] = useState('')

    const router = useRouter();

    const users = { email: 'Juan', password: '1234*' }

    const accesoLogin = () => {
        if (!name || !password) {
            alert('Debe completar todos los campos')
            return
        }

        if (name === users.email && password === users.password) {
            alert('Ingreso correcto')
            router.replace('/tabs/home')
        } else {
            alert('Credenciales inválidas')
        }
    }



    return (
        <ImageBackground
            source={{ uri: 'https://images.unsplash.com/photo-1557683316-973673baf926' }}
            style={styles.container}
            resizeMode="cover"
        >
            <View style={styles.containerLogin}>

                <View style={styles.iconCircle}>
                    <MaterialCommunityIcons
                        name="shield-lock-outline"
                        size={40}
                        color="#1565c0"
                    />
                </View>

                <Text style={styles.titulo}>Login</Text>

                <View style={styles.form}>

                    <View style={styles.inputContainer}>
                        <MaterialCommunityIcons
                            name="account-outline"
                            size={20}
                            color="#666"
                        />
                        <TextInput
                            placeholder='Usuario'
                            value={name}
                            onChangeText={setName}
                            style={styles.input}
                        />
                    </View>

                    <View style={styles.inputContainer}>
                        <MaterialCommunityIcons
                            name="lock-outline"
                            size={20}
                            color="#666"
                        />
                        <TextInput
                            placeholder='Contraseña'
                            value={password}
                            onChangeText={setPassword}
                            style={styles.input}
                            secureTextEntry
                        />
                    </View>

                </View>

                <TouchableOpacity
                    style={styles.boton}
                    onPress={accesoLogin}
                >
                    <Text style={styles.botonTexto}>Ingresar</Text>
                </TouchableOpacity>

            </View>
        </ImageBackground>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    containerLogin: {
        backgroundColor: 'white',
        borderRadius: 20,
        padding: 20,
        width: 300,
        alignItems: 'center',
        elevation: 10,
    },
    titulo: {
        fontSize: 26,
        fontWeight: 'bold',
        marginBottom: 15
    },
    form: {
        width: '100%',
    },
    inputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        borderWidth: 1,
        borderRadius: 12,
        paddingHorizontal: 10,
        marginBottom: 15,
    },
    input: {
        flex: 1,
        height: 40,
        marginLeft: 8,
        borderWidth: 0,
    },
    boton: {
        backgroundColor: '#1565c0',
        paddingVertical: 12,
        borderRadius: 12,
        width: '100%',
        alignItems: 'center',
        marginTop: 15,
    },
    botonTexto: {
        color: 'white',
        fontWeight: 'bold'
    },
    iconCircle: {
        width: 80,
        height: 80,
        borderRadius: 35,
        backgroundColor: '#f0f4ff',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 10,
    }
})