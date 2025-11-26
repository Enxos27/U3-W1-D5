import Alert from 'react-bootstrap/Alert';

const SingleComments = ({ comment }) => (
  <Alert variant="dark" className='shadow'>
      <Alert.Heading className='text-black' >{comment.rate}/5</Alert.Heading>
      
      <hr />
      <p className="mb-0 text-black">
        {comment.comment} <br />
      </p>
    </Alert>
);

export default SingleComments