// import React from 'react';
// import { View, Text, Button } from 'react-native';
// import AsyncStorage from '@react-native-async-storage/async-storage';

// const SeleccionIdioma = ({ setIdiomaSeleccionado }) => {
//   const seleccionarIdioma = async (idioma) => {
//     await AsyncStorage.setItem('idioma', idioma);
//     setIdiomaSeleccionado(idioma);
//   };

//   return (
//     <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
//       <Text>Seleccione su idioma:</Text>
//       <Button title="Español" onPress={() => seleccionarIdioma('es')} />
//       <Button title="English" onPress={() => seleccionarIdioma('en')} />
//     </View>
//   );
// };

// export default SeleccionIdioma;