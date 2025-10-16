import {
  Box,
  Typography,
  FormControlLabel,
  Checkbox,
  Slider,
} from '@mui/material';

const FilterSidebar = ({ filters, setFilters }) => {
  const handleCheckboxChange = (type, value) => {
    // console.log("Clicked:", type, value);
    setFilters((prev) => {
      const updated = {
        ...prev,
        [type]: prev[type].includes(value)
          ? prev[type].filter((v) => v !== value)
          : [...prev[type], value],
      };
      //console.log("Sending updated filters to parent:", updated);
      return updated;
    });
  };

  return (
    <Box width={250} p={2} borderRight="1px solid #ccc">
      <Typography variant="h6" gutterBottom>Filters</Typography>

      {/* Brand */}
      <Typography variant="subtitle1" mt={2} sx={{ fontWeight: 'bold', fontSize: '1.5rem' }}>Brand</Typography>
      {['Nokia', 'Motorola', 'Apple', 'Redmi', 'Google', 'Samsung'].map((brand) => (
        <FormControlLabel
          key={brand}
          control={
            <Checkbox
              checked={filters.brand.includes(brand)}
              onChange={() => handleCheckboxChange('brand', brand)}
            />
          }
          label={brand}
        />
      ))}

      {/* Color */}
      <Typography variant="subtitle1" mt={2} sx={{ fontWeight: 'bold', fontSize: '1.5rem' }}>Color</Typography>
      {['Black', 'White', 'Green', 'Grey'].map((color) => (
        <FormControlLabel
          key={color}
          control={
            <Checkbox
              checked={filters.color.includes(color)}
              onChange={() => handleCheckboxChange('color', color)}
            />
          }
          label={color}
        />
      ))}

      {/* Size */}
      <Typography variant="subtitle1" mt={2} sx={{ fontWeight: 'bold', fontSize: '1.5rem' }}>Size</Typography>
      {['1.7', '6.1', '6.3', '6.7', '6.8', '6.9'].map((size) => (
        <FormControlLabel
          key={size}
          control={
            <Checkbox
              checked={filters.size.includes(size)}
              onChange={() => handleCheckboxChange('size', size)}
            />
          }
          label={size}
        />
      ))}

      {/* Price Slider */}
      <Typography variant="subtitle1" mt={2}>Price</Typography>
      <Slider
        value={filters.price}
        onChange={(_, value) => setFilters((prev) => ({ ...prev, price: value }))}
        valueLabelDisplay="auto"
        valueLabelFormat={(value) => `₹${value.toLocaleString('en-IN')}`}
        step={1000}
        min={0}
        max={200000}
        sx={{ width: '90%', color: 'black' }}
      />
    </Box>
  );
};

export default FilterSidebar;
