import express from "express";
import { LeadFacade } from "./facade/LeadFacade";

const app = express();
app.use(express.json());

const facade = new LeadFacade();

app.post("/leads", (req, res) => {
  try {
    const lead = facade.criarLead(req.body);
    res.json(lead);
  } catch (e: any) {
    res.status(400).json({ erro: e.message });
  }
});

app.get("/leads", (req, res) => {
  res.json(facade.listar());
});

app.get("/leads/:id", (req, res) => {
  const lead = facade.buscar(Number(req.params.id));
  res.json(lead);
});

app.put("/leads/:id/avancar", (req, res) => {
  try {
    const lead = facade.avancar(Number(req.params.id));
    res.json(lead);
  } catch (e: any) {
    res.status(400).json({ erro: e.message });
  }
});

app.listen(3000, () => {
  console.log("Servidor rodando em http://localhost:3000");
});