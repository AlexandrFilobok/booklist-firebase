import Book from '../components/Book.jsx';
import Header from '../components/Header.jsx';
import {useSelector, useDispatch} from 'react-redux';
import {selectBooks} from '../store/booksSlice.js';
import { collection, query, where, getDocs } from "firebase/firestore";
import { useEffect, useState, use } from 'react';
import { fetchBooks } from '../store/booksSlice.js';

function BooksPage() {

  // const books = useSelector(selectBooks);
  const books = useSelector(selectBooks).books;
  const pageTitle = "📖 Book List with Router, Redux & Firebase";
  const dispatch = useDispatch();
  const booksStatus = useSelector(selectBooks).status;

  
useEffect(() => {
  if(booksStatus == 'idle'){
  dispatch(fetchBooks());
  }

}, [])
  
    
    
    return (
      <>
        <div className="container">
            <Header pageTitle={pageTitle} />
            <div className="books-container">

              { books.length ?
                <div className="books-list">
                    
                    {books.map(book => 
                    
                    <Book key={book.id} book={book}  />
                    
                    )}

                </div> : booksStatus == 'loading' ?
                <div>Loading...</div> :
                <div>Book list is empty.</div>
                }
            </div>
        </div>
      </>
    )
  }
  
  export default BooksPage
  