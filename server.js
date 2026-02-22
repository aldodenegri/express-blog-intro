const express = require('express');
const app = express();
const port = 3000;

// Configurazione asset statici
app.use(express.static('public'));

// Array dei post
const posts = [
  {
    titolo: "Primo Post",
    contenuto: "Questo è il contenuto del primo post",
    immagine: "",
    tags: ["intro", "blog", "welcome"]
  },
  {
    titolo: "Secondo Post",
    contenuto: "Opinioni sui Film",
    immagine: "",
    tags: ["movies", "entertainment"]
  },
  {
    titolo: "Terzo Post",
    contenuto: "Cucina Italiana",
    immagine: "",
    tags: ["Italy", "cook"]
  },
  {
    titolo: "Quarto Post",
    contenuto: "Dove passo le vacanze",
    immagine: "",
    tags: ["Travel", "Vacation"]
  },
  {
    titolo: "Quinto Post",
    contenuto: "Quali sono le mie passioni",
    immagine: "",
    tags: ["Fun", "Enjoy"]
  }
];

// Rotta base
app.get('/', (req, res) => {
  res.send("Server del mio blog");
});

// Rotta bacheca
app.get('/bacheca', (req, res) => {
  res.json({posts: posts});
});

// Avvio server
app.listen(port, () => {
  console.log(`Server attivo su http://localhost:${port}`);
});