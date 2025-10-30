import express, { type Request, type Response } from "express";
import axios from "axios";

type Book = {
 id: string,
 title: string,
 author: string,
 pages: number
};

let Books: Book[] = [];

//Servidor Express
const app = express();
const port = 3000;

app.use(express.json());

//---Rutas---
//POST: Guardar un nuevo libro -----------------------------------------------------------
app.post("/api/books", (req: Request, res: Response) => {
  try {
    const nuevo: Book = {
        id: Date.now(),
      ...req.body,
    };
    Books.push(nuevo);
    console.log(nuevo)
    res.status(201).json(nuevo);
  } catch (err: any) {
        res.status(404).json({ message: "404: Not Found", detail: err.message });
  }
});

//GET:  Obtener todos los libroslibros ------------------------------------------------------------------
app.get("/api/books", (_req: Request, res: Response) => {
    try{
        res.json(Books);
    }catch(err: any){
        res.status(404).json({ message: "404: Not Found", detail: err.message });

    }
});

//PUT: Actulizar un libro ----------------------------------------------------------------
app.put("/api/books/:id", (req: Request, res: Response)=> {
  const id = String(req.params.id);
  console.log(Books.length)
  const index = Books.findIndex((x) => x.id === id);
  Books.forEach(b => console.log(b.id))
  if (index === -1) return res.status(404).json({ message: "Libro no encontrado" });

  const updated: Book = {
    ...Books[index],
    ...req.body,
  };
  Books[index] = updated;
  res.json(updated);
});

//DELETE: Eliminar un libro ---------------------------------------------------------------
app.delete("/api/books/:id", (req: Request, res: Response) => {
  try {
    const id = String(req.params.id);
    Books = Books.filter((x) => x.id !== id);
    res.json({ message: "Libro eliminado correctamente" });
  } catch (err: any) {
    res.status(500).json({ message: "Error al eliminar el libro", detail: err.message });
  }
});

// --- Inicio del servidor ---
app.listen(port, () => {
  console.log(`🚀 Servidor en http://localhost:${port}`);

});
