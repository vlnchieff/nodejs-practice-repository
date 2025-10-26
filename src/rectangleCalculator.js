
function calculateRectanglePerimeter(length, width) {
  if (typeof length !== 'number' || typeof width !== 'number') {
    throw new Error('Length and width must be numbers');
  }

  if (isNaN(length) || isNaN(width)) {
    throw new Error('Length and width must be valid numbers');
  }

  if (length <= 0 || width <= 0) {
    throw new Error('Length and width must be positive numbers');
  }

  return 2 * (length + width);
}

module.exports = { calculateRectanglePerimeter };