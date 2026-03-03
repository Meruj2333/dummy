import mysql from "mysql2/promise"
const db=mysql.createPool({
    user: 'root',
    host: 'localhost',
    password: 'veccec66',
    database: 'dummy',
    port: 3306,
})

console.log("sax lava")
export default db