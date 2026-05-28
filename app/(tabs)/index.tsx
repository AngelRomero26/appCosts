// // import React, { useState, useEffect } from 'react';
// // import { View, Text, TextInput, Button, FlatList, StyleSheet, Alert } from 'react-native';
// // //import AsyncStorage from '@react-native-async-storage/async-storage';
// // import * as SQLite from 'expo-sqlite';

// // // Abrimos la conexión con la base de datos usando expo-sqlite
// // const db = SQLite.openDatabaseSync('gastos.db');

// // const App = () => {
// //   //const [idiomaSeleccionado, setIdiomaSeleccionado] = useState<string | null>(null);
// //   const [idiomaSeleccionado, setIdiomaSeleccionado] = useState('es');
// //   const [descripcion, setDescripcion] = useState('');
// //   const [monto, setMonto] = useState('');
// //   const [categoria, setCategoria] = useState('');
// //   const [fecha, setFecha] = useState('');
// //   const [gastos, setGastos] = useState([]);
// //   const [totalGastos, setTotalGastos] = useState(0);

// //   // Obtener idioma almacenado al iniciar la app
// //   useEffect(() => {
// //     const obtenerIdioma = async () => {
// //       try {
// //         //const idioma = await AsyncStorage.getItem('idioma');
// //         const idioma = getItem('idioma');
// //         if (idioma) {
// //           setIdiomaSeleccionado(idioma);
// //         }
// //       } catch (error) {
// //         console.log('Error al cargar el idioma:', error);
// //       }
// //     };
// //     obtenerIdioma();
// //   }, []);

// //   // Crear tabla de gastos al iniciar la app
// //   useEffect(() => {
// //     crearTabla();
// //     obtenerGastos();
// //   }, []);

// //   const crearTabla = () => {
// //     db.transaction(tx => {
// //       tx.executeSql(
// //         `CREATE TABLE IF NOT EXISTS gastos (
// //           id INTEGER PRIMARY KEY AUTOINCREMENT, 
// //           descripcion TEXT, 
// //           monto REAL, 
// //           categoria TEXT, 
// //           fecha TEXT
// //         )`,
// //         [],
// //         () => { console.log('Tabla creada'); },
// //         error => { console.log('Error al crear la tabla', error); }
// //       );
// //     });
// //   };

// //   const registrarGasto = () => {
// //     if (!descripcion || !monto || !categoria || !fecha) {
// //       Alert.alert('Error', 'Todos los campos son obligatorios');
// //       return;
// //     }

// //     db.transaction(tx => {
// //       tx.executeSql(
// //         'INSERT INTO gastos (descripcion, monto, categoria, fecha) VALUES (?,?,?,?)',
// //         [descripcion, parseFloat(monto), categoria, fecha],
// //         (tx, results) => {
// //           if (results.rowsAffected > 0) {
// //             Alert.alert('Éxito', 'Gasto registrado');
// //             obtenerGastos();
// //             limpiarFormulario();
// //           }
// //         },
// //         error => { console.log('Error al registrar gasto', error); }
// //       );
// //     });
// //   };

// //   const obtenerGastos = () => {
// //     db.transaction(tx => {
// //       tx.executeSql(
// //         'SELECT * FROM gastos ORDER BY fecha DESC',
// //         [],
// //         (tx, results) => {
// //           let tempGastos = [];
// //           let total = 0;
// //           for (let i = 0; i < results.rows.length; i++) {
// //             let row = results.rows.item(i);
// //             tempGastos.push(row);
// //             total += row.monto;
// //           }
// //           setGastos(tempGastos);
// //           setTotalGastos(total);
// //         },
// //         error => { console.log('Error al obtener gastos', error); }
// //       );
// //     });
// //   };

// //   const limpiarFormulario = () => {
// //     setDescripcion('');
// //     setMonto('');
// //     setCategoria('');
// //     setFecha('');
// //   };
// //  // const seleccionarIdioma = async (idioma) => {
// //   const seleccionarIdioma = (idioma) => {
// //     try {
// //       //await AsyncStorage.setItem('idioma', idioma);
// //       setIdiomaSeleccionado(idioma);
// //     } catch (error) {
// //       console.log('Error al guardar el idioma:', error);
// //     }
// //   };

// //   // Mostrar pantalla de selección de idioma si no está seleccionado
// //   if (!idiomaSeleccionado) {
// //     return (
// //       <View style={styles.container}>
// //         <Text style={styles.text}>Seleccione su idioma:</Text>
// //         <Button title="Español" onPress={() => seleccionarIdioma('es')} />
// //         <Button title="English" onPress={() => seleccionarIdioma('en')} />
// //       </View>
// //     );
// //   }

// //   // Si el idioma está seleccionado, mostrar la pantalla de registro de gastos
// //   return (
// //     <View style={styles.container}>
// //       <Text>{idiomaSeleccionado === 'es' ? 'Registrar Gasto' : 'Register Expense'}</Text>
// //       <TextInput
// //         style={styles.input}
// //         placeholder={idiomaSeleccionado === 'es' ? 'Descripción' : 'Description'}
// //         value={descripcion}
// //         onChangeText={setDescripcion}
// //       />
// //       <TextInput
// //         style={styles.input}
// //         placeholder={idiomaSeleccionado === 'es' ? 'Monto' : 'Amount'}
// //         value={monto}
// //         onChangeText={setMonto}
// //         keyboardType="numeric"
// //       />
// //       <TextInput
// //         style={styles.input}
// //         placeholder={idiomaSeleccionado === 'es' ? 'Categoría' : 'Category'}
// //         value={categoria}
// //         onChangeText={setCategoria}
// //       />
// //       <TextInput
// //         style={styles.input}
// //         placeholder={idiomaSeleccionado === 'es' ? 'Fecha (YYYY-MM-DD)' : 'Date (YYYY-MM-DD)'}
// //         value={fecha}
// //         onChangeText={setFecha}
// //       />
// //       <Button title={idiomaSeleccionado === 'es' ? 'Guardar Gasto' : 'Save Expense'} onPress={registrarGasto} />

// //       <Text>{idiomaSeleccionado === 'es' ? 'Gastos Registrados' : 'Registered Expenses'}</Text>
// //       <FlatList
// //         data={gastos}
// //         keyExtractor={(item) => item.id.toString()}
// //         renderItem={({ item }) => (
// //           <View style={styles.gastoItem}>
// //             <Text>{`${item.descripcion} - $${item.monto} - ${item.categoria} - ${item.fecha}`}</Text>
// //           </View>
// //         )}
// //       />
// //       <Text>{idiomaSeleccionado === 'es' ? `Total: $${totalGastos}` : `Total: $${totalGastos}`}</Text>
// //     </View>
// //   );
// // };

// // const styles = StyleSheet.create({
// //   container: {
// //     padding: 20,
// //     flex: 1,
// //   },
// //   input: {
// //     borderWidth: 1,
// //     marginVertical: 5,
// //     padding: 10,
// //   },
// //   gastoItem: {
// //     padding: 10,
// //     borderBottomWidth: 1,
// //   },
// //   text: {
// //     fontSize: 18,
// //     marginBottom: 20,
// //   },
// // });

// // export default App;










// import React, { useState, useEffect } from 'react';
// import { View, Text, Button, StyleSheet, TextInput, FlatList } from 'react-native';
// import * as SQLite from 'expo-sqlite';

// // Abrir o crear la base de datos
// const db = SQLite.openDatabaseSync('dbGastos.db');

// const App = () => {
//   const [idiomaSeleccionado, setIdiomaSeleccionado] = useState<string>('');  // Estado para el idioma
//   const [descripcion, setDescripcion] = useState<string>('');  // Estado para descripción del gasto
//   const [monto, setMonto] = useState<string>('');  // Estado para el monto del gasto
//   const [gastos, setGastos] = useState<any[]>([]);  // Estado para la lista de gastos

//   // Crear la tabla de gastos al iniciar la app si no existe
//   useEffect(() => {
//   //   db.transaction(tx => {
//   //     tx.executeSql(
//   //       'CREATE TABLE IF NOT EXISTS gastos (id INTEGER PRIMARY KEY AUTOINCREMENT, descripcion TEXT, monto TEXT);'
//   //     );
//   //   });
//   //   cargarIdioma();  // Cargar idioma seleccionado al inicio
//   //   cargarGastos();  // Cargar los gastos de la base de datos
//   // }, []);
//   db.exec([{ sql: 'CREATE TABLE IF NOT EXISTS gastos (id INTEGER PRIMARY KEY AUTOINCREMENT, descripcion TEXT, monto TEXT);', args: [] }], false, (err) => {
//     if (err) {
//       console.error(err);
//     }
//   });
//   cargarIdioma();  
//   cargarGastos();  
// }, []);

//   // Función para guardar el idioma en la base de datos
//   const guardarIdioma = (idioma: string) => {
//     db.transaction(tx => {
//       tx.executeSql(
//         'CREATE TABLE IF NOT EXISTS configuracion (id INTEGER PRIMARY KEY AUTOINCREMENT, idioma TEXT);'
//       );
//       tx.executeSql('DELETE FROM configuracion;');  // Elimina el idioma anterior
//       tx.executeSql('INSERT INTO configuracion (idioma) values (?);', [idioma]);
//     });
//     setIdiomaSeleccionado(idioma);  // Actualizar el estado
//   };

//   // Función para cargar el idioma desde la base de datos
//   const cargarIdioma = () => {
//     db.transaction(tx => {
//       tx.executeSql(
//         'SELECT idioma FROM configuracion;',
//         [],
//         (_, { rows }) => {
//           if (rows.length > 0) {
//             setIdiomaSeleccionado(rows.item(0).idioma);
//           } else {
//             setIdiomaSeleccionado('es');  // Valor por defecto
//           }
//         }
//       );
//     });
//   };

//   // Función para agregar un gasto a la base de datos
//   const agregarGasto = () => {
//     db.transaction(tx => {
//       tx.executeSql(
//         'INSERT INTO gastos (descripcion, monto) values (?, ?);',
//         [descripcion, monto],
//         (_, resultSet) => {
//           cargarGastos();  // Refrescar la lista de gastos
//           setDescripcion('');  // Limpiar el campo de descripción
//           setMonto('');  // Limpiar el campo de monto
//         }
//       );
//     });
//   };

//   // Función para cargar los gastos desde la base de datos
//   const cargarGastos = () => {
//     // db.transaction(tx => {
//     //   tx.executeSql(
//     //     'SELECT * FROM gastos;',
//     //     [],
//     //     (_, { rows }) => {
//     //       const gastosArray = [];
//     //       for (let i = 0; i < rows.length; i++) {
//     //         gastosArray.push(rows.item(i));
//     //       }
//     //       setGastos(gastosArray);
//     //     }
//     //   );
//     // });
//     db.exec([{ sql: 'SELECT * FROM gastos;', args: [] }], false, (err, result) => {
//       if (err) {
//         console.error(err);
//       } else {
//         const gastosArray = [];
//         for (let i = 0; i < result[0].rows.length; i++) {
//           gastosArray.push(result[0].rows.item(i));
//         }
//         setGastos(gastosArray);
//       }
//     });
//   };

//   return (
//     <View style={styles.container}>
//       {/* Selección de idioma */}
//       {!idiomaSeleccionado ? (
//         <View>
//           <Text>Seleccione su idioma:</Text>
//           <Button title="Español" onPress={() => guardarIdioma('es')} />
//           <Button title="English" onPress={() => guardarIdioma('en')} />
//         </View>
//       ) : (
//         <View>
//           <Text>
//             {idiomaSeleccionado === 'es'
//               ? 'Idioma seleccionado: Español'
//               : 'Selected language: English'}
//           </Text>
          
//           {/* Formulario de gasto */}
//           <TextInput
//             placeholder="Descripción"
//             value={descripcion}
//             onChangeText={setDescripcion}
//             style={styles.input}
//           />
//           <TextInput
//             placeholder="Monto"
//             value={monto}
//             onChangeText={setMonto}
//             keyboardType="numeric"
//             style={styles.input}
//           />
//           <Button title="Agregar Gasto" onPress={agregarGasto} />

//           {/* Mostrar lista de gastos */}
//           <FlatList
//             data={gastos}
//             keyExtractor={(item) => item.id.toString()}
//             renderItem={({ item }) => (
//               <View style={styles.item}>
//                 <Text>{item.descripcion}: {item.monto}</Text>
//               </View>
//             )}
//           />
//         </View>
//       )}
//     </View>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     justifyContent: 'center',
//     padding: 20,
//   },
//   input: {
//     borderColor: '#ccc',
//     borderWidth: 1,
//     padding: 10,
//     marginVertical: 5,
//   },
//   item: {
//     padding: 10,
//     borderBottomColor: '#ccc',
//     borderBottomWidth: 1,
//   },
// });

// export default App;






//ultimo modificadp --reciente----------------------------------------------------------


import React, { useState, useEffect } from 'react';
import { View, Text, Button, StyleSheet, TextInput, FlatList } from 'react-native';
import * as SQLite from 'expo-sqlite';

const App = () => {
  const [idiomaSeleccionado, setIdiomaSeleccionado] = useState<string>('');  
  const [descripcion, setDescripcion] = useState<string>('');  
  const [monto, setMonto] = useState<string>('');  
  const [gastos, setGastos] = useState<any[]>([]);  
  const [db, setDB] = useState<SQLite.SQLiteDatabase>();

  // Abrir o crear la base de datos
  async function conexion(){
    const db = await SQLite.openDatabaseAsync('dbGastos.db');
    setDB(db);
  }


  // Cargar y crear tablas al inicio
  useEffect(() => {
    const initDB = async () => {
      await db?.execAsync('CREATE TABLE IF NOT EXISTS gastos (id INTEGER PRIMARY KEY AUTOINCREMENT, descripcion TEXT, monto TEXT);');
      await db?.execAsync('CREATE TABLE IF NOT EXISTS configuracion (id INTEGER PRIMARY KEY AUTOINCREMENT, idioma TEXT);');
      await cargarIdioma();  
      await cargarGastos();  
    };
    initDB();
  }, []);

  // Guardar idioma en la base de datos
  const guardarIdioma = async (idioma: string) => {
    //await db?.execAsync(async () => {
      await db?.execAsync('DELETE FROM configuracion;');
      await db?.runAsync('INSERT INTO configuracion (idioma) VALUES (?);', [idioma]);
    setIdiomaSeleccionado(idioma);  
  };

  // Cargar el idioma seleccionado
  const cargarIdioma = async () => {
    const result = await db.execAsync('SELECT idioma FROM configuracion;', []);
    });
    if (result[0].rows.length > 0) {
      setIdiomaSeleccionado(result[0].rows.item(0).idioma);
    } else {
      setIdiomaSeleccionado('es');  
    }
  };

  // Agregar gasto a la base de datos
  const agregarGasto = async () => {
    await db.transaction(async (tx:any) => {
      await tx.executeSql('INSERT INTO gastos (descripcion, monto) VALUES (?, ?);', [descripcion, monto]);
      await cargarGastos();  
      setDescripcion('');  
      setMonto('');  
    });
  };

  // Cargar todos los gastos
  const cargarGastos = async () => {
    const result = await db.execAsync(async (tx:any) => {
      return await db.execAsync('SELECT * FROM gastos;', []);
    });
    const gastosArray = [];
    for (let i = 0; i < result[0].rows.length; i++) {
      gastosArray.push(result[0].rows.item(i));
    }
    setGastos(gastosArray);
  };

  useEffect(
    () => {
      conexion()
    },
    []
  )

  return (
    <View style={styles.container}>
      {!idiomaSeleccionado ? (
        <View>
          <Text>Seleccione su idioma:</Text>
          <Button title="Español" onPress={() => guardarIdioma('es')} />
          <Button title="English" onPress={() => guardarIdioma('en')} />
        </View>
      ) : (
        <View>
          <Text>
            {idiomaSeleccionado === 'es'
              ? 'Idioma seleccionado: Español'
              : 'Selected language: English'}
          </Text>
          
          <TextInput
            placeholder="Descripción"
            value={descripcion}
            onChangeText={setDescripcion}
            style={styles.input}
          />
          <TextInput
            placeholder="Monto"
            value={monto}
            onChangeText={setMonto}
            keyboardType="numeric"
            style={styles.input}
          />
          <Button title="Agregar Gasto" onPress={agregarGasto} />

          <FlatList
            data={gastos}
            keyExtractor={(item) => item.id.toString()}
            renderItem={({ item }) => (
              <View style={styles.item}>
                <Text>{item.descripcion}: {item.monto}</Text>
              </View>
            )}
          />
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
  },
  input: {
    borderColor: '#ccc',
    borderWidth: 1,
    padding: 10,
    marginVertical: 5,
  },
  item: {
    padding: 10,
    borderBottomColor: '#ccc',
    borderBottomWidth: 1,
  },
});
export default App;




// import React, { useState, useEffect } from 'react';
// import { View, Text, Button, StyleSheet, TextInput, FlatList } from 'react-native';
// import * as SQLite from 'expo-sqlite';

// // Abrir o crear la base de datos
// const db = SQLite.openDatabaseSync('dbGastos.db');

// const App = () => {
//   const [idiomaSeleccionado, setIdiomaSeleccionado] = useState<string>('');  
//   const [descripcion, setDescripcion] = useState<string>('');  
//   const [monto, setMonto] = useState<string>('');  
//   const [gastos, setGastos] = useState<any[]>([]);

//   // Cargar y crear tablas al inicio
//   // useEffect(() => {
//   //   const initDB = () => {
//   //     db.transaction(tx => {
//   //       tx.executeSql('CREATE TABLE IF NOT EXISTS gastos (id INTEGER PRIMARY KEY AUTOINCREMENT, descripcion TEXT, monto TEXT);');
//   //       tx.executeSql('CREATE TABLE IF NOT EXISTS configuracion (id INTEGER PRIMARY KEY AUTOINCREMENT, idioma TEXT);');
//   //     }, (error) => {
//   //       console.error("Error al crear tablas: ", error);
//   //     }, () => {
//   //       cargarIdioma();  
//   //       cargarGastos();
//   //     });
//   //   };
//   //   initDB();
//   // }, []);

//   useEffect(() => {
//     const initDB = () => {
//       db.exec([{ sql: 'CREATE TABLE IF NOT EXISTS gastos (id INTEGER PRIMARY KEY AUTOINCREMENT, descripcion TEXT, monto TEXT);', args: [] }], false, (error) => {
//         if (error) {
//           console.error("Error al crear tabla de gastos: ", error);
//         }
//       });



//   // Guardar idioma en la base de datos
//   const guardarIdioma = (idioma: string) => {
//     db.transaction(tx => {
//       tx.executeSql('DELETE FROM configuracion;');
//       tx.executeSql('INSERT INTO configuracion (idioma) VALUES (?);', [idioma]);
//     }, (error) => {
//       console.error("Error al guardar idioma: ", error);
//     }, () => {
//       setIdiomaSeleccionado(idioma);  
//     });
//   };

//   // Cargar el idioma seleccionado
//   const cargarIdioma = () => {
//     db.transaction(tx => {
//       tx.executeSql('SELECT idioma FROM configuracion;', [], (tx, result) => {
//         if (result.rows.length > 0) {
//           setIdiomaSeleccionado(result.rows.item(0).idioma);
//         } else {
//           setIdiomaSeleccionado('es');  
//         }
//       });
//     });
//   };

//   // Agregar gasto a la base de datos
//   const agregarGasto = () => {
//     db.transaction(tx => {
//       tx.executeSql('INSERT INTO gastos (descripcion, monto) VALUES (?, ?);', [descripcion, monto], () => {
//         cargarGastos();  
//         setDescripcion('');  
//         setMonto('');  
//       });
//     }, (error) => {
//       console.error("Error al agregar gasto: ", error);
//     });
//   };

//   // Cargar todos los gastos
//   const cargarGastos = () => {
//     db.transaction(tx => {
//       tx.executeSql('SELECT * FROM gastos;', [], (tx, result) => {
//         const gastosArray = [];
//         for (let i = 0; i < result.rows.length; i++) {
//           gastosArray.push(result.rows.item(i));
//         }
//         setGastos(gastosArray);
//       });
//     });
//   };

//   return (
//     <View style={styles.container}>
//       {!idiomaSeleccionado ? (
//         <View>
//           <Text>Seleccione su idioma:</Text>
//           <Button title="Español" onPress={() => guardarIdioma('es')} />
//           <Button title="English" onPress={() => guardarIdioma('en')} />
//         </View>
//       ) : (
//         <View>
//           <Text>
//             {idiomaSeleccionado === 'es'
//               ? 'Idioma seleccionado: Español'
//               : 'Selected language: English'}
//           </Text>
          
//           <TextInput
//             placeholder="Descripción"
//             value={descripcion}
//             onChangeText={setDescripcion}
//             style={styles.input}
//           />
//           <TextInput
//             placeholder="Monto"
//             value={monto}
//             onChangeText={setMonto}
//             keyboardType="numeric"
//             style={styles.input}
//           />
//           <Button title="Agregar Gasto" onPress={agregarGasto} />

//           <FlatList
//             data={gastos}
//             keyExtractor={(item) => item.id.toString()}
//             renderItem={({ item }) => (
//               <View style={styles.item}>
//                 <Text>{item.descripcion}: {item.monto}</Text>
//               </View>
//             )}
//           />
//         </View>
//       )}
//     </View>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     justifyContent: 'center',
//     padding: 20,
//   },
//   input: {
//     borderColor: '#ccc',
//     borderWidth: 1,
//     padding: 10,
//     marginVertical: 5,
//   },
//   item: {
//     padding: 10,
//     borderBottomColor: '#ccc',
//     borderBottomWidth: 1,
//   },
// });

// export default App;


















// import { View, Text, Button, StyleSheet, TextInput, FlatList, Platform } from 'react-native';
// import { useState, useEffect } from 'react';
// import * as SQLite from 'expo-sqlite';


// export default function app(){

//   const [text, setText] = useState("")
//   const [idiomaSeleccionado, setIdiomaSeleccionado] = useState<string>(''); 
//   const [descripcion, setDescripcion] = useState<string>('');  
//   const [monto, setMonto] = useState<string>('');  
//   const [gastos, setGastos] = useState<any[]>([]);
//   const [db, setDB] = useState<SQLite.SQLiteDatabase>();

//   async function connectSQLite(){
//     const conexion = await SQLite.openDatabaseAsync('app_gastos');
//     setDB(conexion)
//   }

//   useEffect(
//     ()=> {
//       if(db){
//         cambiarIdioma()
//       }
//     },
//     []     
//   )


//   useEffect(
//     ()=>{
//         connectSQLite()
//     },
//     []
//   )


//   async function cambiarIdioma(idioma:string){
//     await db?.execAsync('PRAGMA journal_mode = WALL; CREATE TABLE IF NOT EXISTS app_gastos(id INT PRIMARY KEY NOT NULL, idioma VARCHAR(10) NOT NULL);');

//     await db?.execAsync(`INSERT INTO app_gastos(id, idioma) VALUES((1, 'ingles'),(2, 'espanol'));`, idioma)
    
//     if(!db)return;
//     if(idioma = 'es'){
//     db.runAsync('INSERT INTO configuracion (idioma) VALUES (?);', [idioma]);
//     }else{
//       db.runAsync('INSERT INTO configuracion (idioma) VALUES (?);', [idioma]);
//     }

//    return cambiarIdioma;
    
//   }


//   return(
//     <View>
//       <Text style = {{marginTop:50, margin:20, textAlign:'center', fontWeight:'bold',fontSize:25}}>
//         App Gastos
//       </Text>
//       <View style={{width:300,margin:30}}>
//         <View style={{margin:20}}>
//         <Button title='Ingles' color='green' onPress={cambiarIdioma}/>
//         </View>
//         <View style={{margin:20}}>
//         <Button title='Espanol' color='green' onPress={cambiarIdioma}/>
//         </View>
//       </View>
//     </View>
//   )


// }


 
