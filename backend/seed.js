import "dotenv/config";
import mysql from "mysql2/promise";
const connection = await mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME
});

const response = await fetch("https://dummyjson.com/products?limit=0");
const data = await response.json();

for (let p of data.products) {
    await connection.execute(
        `INSERT INTO products
         (id,title,description,price,discountPercentage,rating,stock,brand,category,thumbnail)
         VALUES (?,?,?,?,?,?,?,?,?,?)`,

            [
                p.id ?? null,
                p.title ?? null,
                p.description ?? null,
                p.price ?? null,
                p.discountPercentage ?? null,
                p.rating ?? null,
                p.stock ?? null,
                p.brand ?? null,
                p.category ?? null,
                p.thumbnail ?? null

        ]
    );
}

console.log("Products inserted ✅");
process.exit();