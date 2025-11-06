import ProductData from './ProductData.mjs';
import ProductList from './ProductList.mjs';
import { loadHeaderFooter, getParam } from './utils.mjs';

// Load header/footer
loadHeaderFooter();

// Get category from URL
const category = getParam('category');

// Create data source
const dataSource = new ProductData(category);

// Select container
const listElement = document.querySelector('.product-list');

// Initialize product list
const myList = new ProductList(category, dataSource, listElement);
myList.init();
