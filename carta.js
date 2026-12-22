// Conexión con la base de datos (Firebase) donde se guardan los ingredientes agotados.
// Estos dos datos son públicos: lo que protege la escritura son las reglas y la contraseña.
const FIREBASE={apiKey:'AIzaSyC0-hWzVlXA8AmKgHYx01GdAMSqgau1QzM',databaseURL:'https://badanabowlsadmin-default-rtdb.firebaseio.com'};
const ADMIN_EMAIL='admin@badanabowls.cl';

// Ingredientes de la carta. Los usan la página y el panel /admin
const PASOS=[
 {id:'base',titulo:'Base',nota:'Escoge una',max:1,min:1,ops:['Arroz clásico','Arroz al cilantro','Lechuga','Repollo']},
 {id:'proteina',titulo:'Proteína',nota:'Escoge una · proteína extra +$1.000',max:2,min:1,ops:['Pollo','Camarón','Poroto negro','Proteína de soya'],extraDesde:2,extraPrecio:1000},
 {id:'verduras',titulo:'Verduras',nota:'Máximo tres',max:3,min:0,ops:['Porotos verdes','Lechuga','Arvejas','Repollo morado','Zanahoria','Choclo'],nuevo:['Porotos verdes']},
 {id:'salsas',titulo:'Salsas',nota:'Máximo tres',max:3,min:0,ops:['Cilantro','Ajo','Queso crema','Cúrcuma','Merkén']},
 {id:'toppings',titulo:'Toppings',nota:'Máximo dos',max:2,min:0,ops:['Sésamo','Chía','Merkén','Limón','Soya']},
 {id:'extras',titulo:'Extras',nota:'+$800 c/u',max:99,min:0,ops:['Champiñón','Palmito','Aceitunas en rodajas','Tomate cherry','Palta','Choclo baby','Kanikama'],precio:800}
];

// Identificador de un ingrediente dentro de su paso. Ej: base + "Arroz al cilantro" = base_arroz-al-cilantro
const claveDe=(paso,op)=>paso+'_'+op.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-');
const urlAgotados=(clave='')=>FIREBASE.databaseURL.replace(/\/+$/,'')+'/agotados'+(clave&&'/'+clave)+'.json';
