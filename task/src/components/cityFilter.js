export default function CityFilter({
  cities,
  selectedCity,
  setSelectedCity,
}) {
  return (
    <select value={selectedCity} onChange={(e) => setSelectedCity(e.target.value)}>
      <option value="">
        All Cities
      </option>
      {cities.map((city) => (
        <option
          key={city}
          value={city}>
          {city}
        </option>
      ))}
    </select>
  );}