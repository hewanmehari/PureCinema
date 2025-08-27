type Props = {
  rating: number; // 0-5 scale
};

export default function StarRating({ rating }: Props) {
  const stars = [];
  for (let i = 1; i <= 5; i++) {
    stars.push(
      <span key={i} className="text-[#FFD700] text-base">
        {rating >= i ? "★" : "☆"}
      </span>
    );
  }
  return <span>{stars}</span>;
}