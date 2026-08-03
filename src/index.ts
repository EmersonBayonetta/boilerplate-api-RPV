import express from "express";
import cors from "cors";

const app = express();
const PORT = 5000;

app.use(express.json());
app.use(cors());

const corsOptions = {
    origin: "*"
}

app.use(cors(corsOptions));

app.get("/healthy", (req, res) => {
    res.status(200).json({ message: "Servidor saudável" });
})

app.listen(PORT, () => {
    console.log(`Servidor está rodando na porta ${PORT}`);
})