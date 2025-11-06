// src/js/product-listing.js
import ProductData from './ProductData.mjs';
import ProductList from './ProductList.mjs';
import { loadHeaderFooter, getParam } from './utils.mjs';

// Load header and footer
loadHeaderFooter();

// Get category from URL
const category = getParam('category') || 'tents';

// Create ProductData instance
const dataSource = new ProductData(category);

// Select container
const listElement = document.querySelector('.product-list');

// Create ProductList instance
const myList = new ProductList(category, dataSource, listElement);

// Initialize rendering
myList.init();
