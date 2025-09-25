export default function Card({ image, title, description, rate, price }) {
  const ratingScore = parseFloat(rate);
  const lowRating = ratingScore < 4;

  return (
    <div className="card">
      <img src={image} alt={title} width="200px" />
      <h2>{title}</h2>
      <p className="sub">{description}</p>
      <p className={`rating ${lowRating ? "bad" : "good"}`}>
        {ratingScore.toFixed(1)} <span className="star">★</span>
      </p>
      <p className="price">{price}</p>
    </div>
  );
}
