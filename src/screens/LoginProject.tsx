import { View, Text, StyleSheet, TextInput, TouchableOpacity,  Alert } from 'react-native'
import React, { useState } from 'react'


export default function LoginProject({navigation}: any) {

    const [name, setName] = useState('')
    const [password, setPasword] = useState('')

    const users ={ email: 'Juan', password: '1234'}

    const accesoLogin = () => {
        if (!name || !password) {
               alert('Debe completar los campos')
               return
            }
       
        if(name === users.email && password === users.password){
            alert('Ingreso al sistema correctamente')
            navigation.replace('Home')  
            return
        } 
        else{
            alert('Credenciales Invalidas')
        }
    }

    
    return (
        <View style={styles.container}>

            <View style={styles.containerLogin}>
                <Text style={{fontSize: 40}}>🔐</Text>
                <Text style={styles.titulo}>Login</Text>

                <View >

                    <TextInput
                        placeholder='Correo Electronico'
                        value={name}
                        onChangeText={setName}
                        style={styles.input}
                        />

                    <TextInput
                        placeholder='Password'
                        value={password}
                        onChangeText={setPasword}
                        style={styles.input}
                        secureTextEntry={true}  />

                </View>

                <View >
                    <TouchableOpacity style={styles.boton} onPress={accesoLogin}>
                        <Text style= {{fontSize: 14, fontWeight: 'bold'}}>Ingresar</Text>
                    </TouchableOpacity>
                </View>

            </View>

        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        height: '100%',
        width: '100%',
        backgroundColor: '#c7f3ae'

    },
    titulo: {
        fontSize: 30,
        fontWeight: 'bold',
        margin: 10
    },
    containerLogin: {
        alignItems: 'center',
        backgroundColor: 'white',
        borderRadius: 20,
        padding: 20,
        elevation: 10,
        width: 300,
        height: 350
    },
    input: {
        width: 220,
        borderRadius: 12,
        padding: 12,
        borderWidth: 1,
        margin: 8,
        marginBlockEnd: 20
    },
    boton: {
        backgroundColor: '#c7f3ae',
        paddingVertical: 12,
        paddingHorizontal: 25,
        borderRadius: 12,
        alignItems: 'center',
        elevation: 5,
        borderWidth: 1
    },
    icono: {
        fontSize: 40
    }

})