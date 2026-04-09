import { useState } from "react";

export const Genre = ({ data, addToBasket }) => {

  console.log("data --->", data);
  const [selectedGenre, setSelectedGenre] = useState("fiction");

  const handleGenreChange = (genre) => {
    setSelectedGenre(genre);
  };

  return (
    <div>
      <h1>Bookstore</h1>

      <div>
        {Object.keys(data).map((genre) => (
          <button key={genre} onClick={() => handleGenreChange(genre)}>
            {genre}
          </button>
        ))}
      </div>

      <div>
        <h2>{selectedGenre.toUpperCase()}</h2>
        <ul>
          {data[selectedGenre].map((book, index) => (
            <li key={index}>
              <strong>{book.title}</strong> by {book.author} - ${book.price.toFixed(2)}
              <button onClick={() => addToBasket(book)}>Add to Basket</button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};