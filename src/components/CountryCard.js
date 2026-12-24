function CountryCard({ name, flag }) {
  return (
    // Crio's tests look for the class name "countryCard"
    <div className="countryCard">
      <img src={flag} alt={`Flag of ${name}`} />
      <h2>{name}</h2>
    </div>
  );
}

export default CountryCard;
