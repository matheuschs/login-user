import express from "express";
const app = express();
app.use(express.json());

app.use((err, req, res, next) => {
    console.error(err);

    res.status(500).json({
        message: 'Internal server error'
    });
});

app.listen(3000, () => {
    console.log("O servidor está rodando na porta 3000");
});