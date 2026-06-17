const { MongoClient } = require('mongodb');

// URL de conexión a MongoDB local
const url = 'mongodb://localhost:27017';
const client = new MongoClient(url);

async function main() { 
    try {
        await client.connect();
        console.log("Conectado exitosamente a MongoDB");
        
        const db = client.db('bbdd'); 
        const collection = db.collection('1ra_coleccion');

        // Poblamiento base de datos desnormalizada
        const facultades = [
            {
                facultad: "Facultad de Ingeniería",
                decano: "Dr. Roberto Méndez",
                presupuesto_anual: 50000000,
                departamento: { nombre: "Depto. Informática", director: "Director X" },
                carreras: [{ nombre: "Ing. en Informática", estudiantes: [{ rut: "11.111.111-1", nombre: "Juan Pérez", promedio: 5.5 }] }]
            },
            {
                facultad: "Facultad de Ciencias Sociales",
                decano: "Dra. Elena Paz",
                presupuesto_anual: 30000000,
                departamento: { nombre: "Depto. Psicología", director: "Director Y" },
                carreras: [{ nombre: "Psicología", estudiantes: [{ rut: "33.333.333-3", nombre: "María Silva", promedio: 5.2 }] }]
            },
            {
                facultad: "Facultad de Medicina",
                decano: "Dr. vicente silva",
                presupuesto_anual: 85000000,
                departamento: { nombre: "Depto. Clínico", director: "Director Z" },
                carreras: [{ nombre: "Medicina", estudiantes: [{ rut: "44.444.444-4", nombre: "Pedro Torres", promedio: 6.5 }] }]
            }
        ];

        await collection.deleteMany({}); 
        await collection.insertMany(facultades); 
        
        console.log("EXITO EN POBLACION");
        
    } catch (error) {
        console.error(error);
    } finally {
        await client.close();
    }
}

main(); 