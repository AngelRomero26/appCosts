// import React, { useState, useEffect } from 'react';
// import { View, Text, TextInput, Button, FlatList, StyleSheet, Alert } from 'react-native';
// import SQLite from 'react-native-sqlite-storage';

// // Abrimos la conexión con la base de datos
// const db = SQLite.openDatabase(
//   {
//     name: 'gastos.db',
//     location: 'default',
//   },
//   () => { console.log('Base de datos abierta'); },
//   error => { console.log('Error al abrir la base de datos', error); }
// );

// const RegistroGastos = ({ idioma }) => {
//   const [descripcion, setDescripcion] = useState('');
//   const [monto, setMonto] = useState('');
//   const [categoria, setCategoria] = useState('');
//   const [fecha, setFecha] = useState('');
//   const [gastos, setGastos] = useState([]);
//   const [totalGastos, setTotalGastos] = useState(0);

//   useEffect(() => {
//     crearTabla();
//     obtenerGastos();
//   }, []);

//   const crearTabla = () => {
//     db.transaction(tx => {
//       tx.executeSql(
//         `CREATE TABLE IF NOT EXISTS gastos (
//           id INTEGER PRIMARY KEY AUTOINCREMENT, 
//           descripcion TEXT, 
//           monto REAL, 
//           categoria TEXT, 
//           fecha TEXT
//         )`,
//         [],
//         () => { console.log('Tabla creada'); },
//         error => { console.log('Error al crear la tabla', error); }
//       );
//     });
//   };

//   const registrarGasto = () => {
//     if (!descripcion || !monto || !categoria || !fecha) {
//       Alert.alert('Error', 'Todos los campos son obligatorios');
//       return;
//     }

//     db.transaction(tx => {
//       tx.executeSql(
//         'INSERT INTO gastos (descripcion, monto, categoria, fecha) VALUES (?,?,?,?)',
//         [descripcion, parseFloat(monto), categoria, fecha],
//         (tx, results) => {
//           if (results.rowsAffected > 0) {
//             Alert.alert('Éxito', 'Gasto registrado');
//             obtenerGastos();
//             limpiarFormulario();
//           }
//         },
//         error => { console.log('Error al registrar gasto', error); }
//       );
//     });
//   };

//   const obtenerGastos = () => {
//     db.transaction(tx => {
//       tx.executeSql(
//         'SELECT * FROM gastos ORDER BY fecha DESC',
//         [],
//         (tx, results) => {
//           let tempGastos = [];
//           let total = 0;
//           for (let i = 0; i < results.rows.length; i++) {
//             let row = results.rows.item(i);
//             tempGastos.push(row);
//             total += row.monto;
//           }
//           setGastos(tempGastos);
//           setTotalGastos(total);
//         },
//         error => { console.log('Error al obtener gastos', error); }
//       );
//     });
//   };

//   const limpiarFormulario = () => {
//     setDescripcion('');
//     setMonto('');
//     setCategoria('');
//     setFecha('');
//   };

//   return (
//     <View style={styles.container}>
//       <Text>{idioma === 'es' ? 'Registrar Gasto' : 'Register Expense'}</Text>
//       <TextInput
//         style={styles.input}
//         placeholder={idioma === 'es' ? 'Descripción' : 'Description'}
//         value={descripcion}
//         onChangeText={setDescripcion}
//       />
//       <TextInput
//         style={styles.input}
//         placeholder={idioma === 'es' ? 'Monto' : 'Amount'}
//         value={monto}
//         onChangeText={setMonto}
//         keyboardType="numeric"
//       />
//       <TextInput
//         style={styles.input}
//         placeholder={idioma === 'es' ? 'Categoría' : 'Category'}
//         value={categoria}
//         onChangeText={setCategoria}
//       />
//       <TextInput
//         style={styles.input}
//         placeholder={idioma === 'es' ? 'Fecha (YYYY-MM-DD)' : 'Date (YYYY-MM-DD)'}
//         value={fecha}
//         onChangeText={setFecha}
//       />
//       <Button title={idioma === 'es' ? 'Guardar Gasto' : 'Save Expense'} onPress={registrarGasto} />

//       <Text>{idioma === 'es' ? 'Gastos Registrados' : 'Registered Expenses'}</Text>
//       <FlatList
//         data={gastos}
//         keyExtractor={(item) => item.id.toString()}
//         renderItem={({ item }) => (
//           <View style={styles.gastoItem}>
//             <Text>{`${item.descripcion} - $${item.monto} - ${item.categoria} - ${item.fecha}`}</Text>
//           </View>
//         )}
//       />
//       <Text>{idioma === 'es' ? `Total: $${totalGastos}` : `Total: $${totalGastos}`}</Text>
//     </View>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     padding: 20,
//     flex: 1,
//   },
//   input: {
//     borderWidth: 1,
//     marginVertical: 5,
//     padding: 10,
//   },
//   gastoItem: {
//     padding: 10,
//     borderBottomWidth: 1,
//   },
// });

// export default RegistroGastos;