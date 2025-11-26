import SingleComment from './SingleComments';

const CommentList = ({ comments }) => (
  <div className="comments-list">
    {comments.length === 0 ? (
      <p className='text-white'>Nessuna recensione ancora. Sii il primo!</p>
    ) : (
      comments.map((comment) => (
        <SingleComment key={comment._id} comment={comment} />
      ))
    )}
  </div>
);

export default CommentList