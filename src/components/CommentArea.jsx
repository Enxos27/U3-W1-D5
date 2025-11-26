import { useState, useEffect } from 'react';
import CommentList from './CommentList';
import SingleComments from './SingleComments'

const CommentArea = (props) => {
  const [comments, setComments] = useState([]); // Array dove salveremo i commenti ottenuti

  const fetchComments = () => {
     const URL = `https://striveschool-api.herokuapp.com/api/comments/${props.bookId}`;
    fetch(URL, {
         headers: {
             "Authorization": "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJfaWQiOiI2OTFmMGU4MjIzZTc0MDAwMTVmN2ZkYjIiLCJpYXQiOjE3NjM2NDMwMTAsImV4cCI6MTc2NDg1MjYxMH0.6BLdSJxayDJINHrg5qO77D3pYxo_AlIZMwKn4m2-F7s"
          }
        })
      .then((response) => {
        if (response.ok) {
          return response.json()
        } else {
          throw new Error('la chiamata non è ok: ' + response.status)
        }
      })
      .then((arrayOfComments) => {
        console.log("Commenti", arrayOfComments)
        setComments(arrayOfComments);
      })
      .catch((err) => {
        console.log('Errore nella chiamata', err)
      })
  } 

    useEffect(() => {
      fetchComments()
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [props.bookId])
  


    // Se non è selezionato nessun libro, mostra un messaggio
    if (!props.bookId) {
        return (
            <div className="comment-area text-center">
                <h3>Seleziona un libro per le recensioni</h3>
            </div>
        );
    }
    return (
      // Mostra l'area dei commenti solo se è selezionato un libro
      <div className="comment-area position-sticky overflow-auto shadow" style={{ top: "30px", maxHeight: "90vh" }}>
        <h3 className='text-white mb-4'>Valutazioni e recensioni</h3>
        <CommentList comments={comments} /> 
      </div>
    );
  }


export default CommentArea