
function Card(props) {
  return (
    <div className="card">
      
      <div className="card-header">
        <img src={props.image} alt="image" />
      </div>

      <div className="post-time">
        <h5>{props.time}</h5>
      </div>

      <div className="post-name">
        <h2>{props.title}</h2>
      </div>

      <div className="main-content">
        <p>{props.description}</p>
      </div>

      <div className="footer">
        <div className="reads">
          <p className="read-no">{props.reads}</p>
          <p>Reads</p>
        </div>

        <div className="views">
          <p className="views-count">{props.views}</p>
          <p>Views</p>
        </div>

        <div className="comment">
          <p className="comment-count">{props.comments}</p>
          <p>Comments</p>
        </div>
      </div>

    </div>
  );
}

export default Card;