import express, {urlencoded} from 'express';
import db from "./config/db.js";
import cors from "cors";
const app = express();
app.use(urlencoded({ extended: true }));
app.use(express.json());
app.use(cors())

app.get('/users', async (req, res) => {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 30;

    const offset = (page - 1) * limit;

    const [products] = await db.query(
        'SELECT * FROM products LIMIT ? OFFSET ?',
        [limit, offset]
    );

    const [[{ total }]] = await db.query(
        'SELECT COUNT(*) as total FROM products'
    );

    res.json({
        products,
        total,
        page,
        limit
    });
});
app.get('/product/:id', async (req, res) => {
    const id = req.params.id;
    const [row] = await db.query('SELECT * FROM products WHERE id = ?', [id]);
    res.json(row[0]);
});
let currentPage = 1;

function fetchProducts(page = 1) {
    fetch(`http://localhost:3000/users?page=${page}&limit=20`)
        .then(res => res.json())
        .then(data => {
            renderProducts(data.products);
            renderPagination(data.totalPages, data.page);
        });
}
//
// app.get('/debts/:id',async(req, res) =>{
//     let id=req.params.id;
//     let [row]=await db.query('SELECT * FROM debts where user_id=?',[id]);
//     res.json(row);
// })
//
// app.post("/user", async (req, res) => {
//     const { name, email } = req.body;
//
//     let [query]= await db.query("INSERT INTO users (name, email) VALUES (?, ?)", [name, email]
//     );
//
//     res.json({
//         id: query.insertId,
//         name:name,
//         email:email,
//
//
//     } );
// });
// app.post("/debt", async (req, res) => {
//     const { user_id,name,price } = req.body;
//
//     let [query]= await db.query("INSERT INTO debts (  user_id,name,price) VALUES (?, ?,?)", [ user_id,name,price]
//     );
//
//     res.json({
//         id: query.insertId,
//         name:name,
//         user_id:user_id,
//         price:price,
//
//
//     } );
// });
// app.get('/debts',async(req, res) =>{
//     let [row]=await db.query('SELECT * FROM debts');
//     res.json(row);
// })
// app.get('/debt/:id',async(req, res) => {
//     let id = req.params.id;
//     let [row]=await db.query('SELECT  FROM debts where user_id=?',[id]);
//     res.json(row);
// })
// app.delete('/debt/:id',async(req, res) => {
//     let id = req.params.id;
//     let [row]=await db.query('DELETE  FROM debts where id=?',[id]);
//     res.json({message: "jnjir"});
// })
// app.delete('/users/:id',async(req, res) => {
//     let id = req.params.id;
//     let [row]=await db.query('DELETE  FROM users where id=?',[id]);
//     res.json({message: "jnjir user"});
// })
//
//
const port = process.env.PORT || 3000;
app.listen(port, () => {
    console.log(`Server running on port ${port}...`);
})