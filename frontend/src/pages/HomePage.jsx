import ListingCard from "../components/ListingCard.jsx";

function HomePage({ listings, onDelete }) {
  return (
    <div className="listings">
      {listings.map((listing) => (
        <ListingCard
          key={listing._id}
          listing={listing}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}

export default HomePage;