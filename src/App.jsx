import { useEffect, useState } from 'react'


const movieList = [
  { title: 'Inception', genre: 'Fantascienza' },
  { title: 'Il Padrino', genre: 'Thriller' },
  { title: 'Titanic', genre: 'Romantico' },
  { title: 'Batman', genre: 'Azione' },
  { title: 'Interstellar', genre: 'Fantascienza' },
  { title: 'Pulp Fiction', genre: 'Thriller' },
];

function App() {
  const [movie, setMovie] = useState(movieList);
  const [newMovie , setNewMovie] = useState("");
  const [formData, setFormData] = useState({
    movieTitle: "",
    movieGenre: ""
  });

  return (
    <>
      <section>
        <ul>
          {movieList.map((singleMovie, index) =>
          <li key={index}>
            {singleMovie.title} - {singleMovie.genre}
          </li>
          )}
        </ul>
      </section>
      
    </>
  )
}

export default App
