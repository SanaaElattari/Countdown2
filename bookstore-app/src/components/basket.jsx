export const Basket = ({ basket, removeFromBasket }) => {
    const total = basket.reduce((sum, book) => sum + book.price, 0);
  
    return (
      <div>
        <h2>Basket</h2>
  
        {basket.length === 0 ? (
          <p>Your basket is empty.</p>
        ) : (
          <>
            <ul>
              {basket.map((book, index) => (
                <li key={`${book.title}-${index}`}>
                  <strong>{book.title}</strong> by {book.author} - ${book.price.toFixed(2)}
                  <button onClick={() => removeFromBasket(index)}>Remove</button>
                </li>
              ))}
            </ul>
  
            <h3>Total: ${total.toFixed(2)}</h3>
          </>
        )}
      </div>
    );
  };