import ProductData from './ProductData.mjs';
import ProductList from './ProductList.mjs';
import { loadHeaderFooter, getParam } from './utils.mjs';

// Load header and footer
loadHeaderFooter();

// Get category from URL (tents, backpacks, etc.)
const category = getParam('category');

// Create data source with category
const dataSource = new ProductData(category);

// Select container for products
const listElement = document.querySelector('.product-list');

// Create ProductList instance
const myList = new ProductList(category, dataSource, listElement);

// Initialize rendering
myList.init();
