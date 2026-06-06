express = require('express');
bodyParser = require('body-parser');
cors = require('cors');

const sql = require('mssql')

const app = express();

app.use(cors());
app.use(express.json());

const config = {
    user: 'sa',
    password: 'ham2644478',
    server: 'SYNTAXLADY\\NEWDB',
    database: 'TestDB',
    options: {
        trustServerCertificate: true,
        encrypt: false
    }
};

sql.connect(config)
    .then(() => console.log("SQL Connected"))
    .catch(err => console.log(err));

app.get('/api/users', async (req, res) => {
    const result = await sql.query("SELECT * FROM registerform");
    res.json(result.recordset);
});

app.post('/api/new-user',async (req,res)=>{
    console.log('Body =>', req.body);
    const { firstname, lastname, password } = req.body;

    await sql.query(`
        INSERT INTO registerform (firstname, lastname, password) VALUES ('${firstname}', '${lastname}', '${password}')
    `);

    res.json({
        success: true,
        user: req.body
    });
})

app.delete('/api/users/:id',async (req,res)=>{
    const id = req.params.id;

    await sql.query(`
    DELETE FROM registerform
    WHERE id = ${id}
    `)
    res.json({ message: "user deleted" });
})

app.put('/api/users/:id',async (req,res)=>{
    const id = req.params.id;
    const { firstname, lastname, password } = req.body;

    await sql.query(`
    UPDATE registerform
    SET firstname = '${firstname}',
        lastname = '${lastname}',
        password = '${password}'
    WHERE id = ${id}
    `)
    res.json({ message: "user updated" });
})

app.listen(3000, (err) =>{
    if(err){
        console.error(err);
    }else {
        console.log('Server started on port 3000');
    }
})