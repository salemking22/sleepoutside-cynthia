// src/js/ProductList.mjs
import { renderListWithTemplate } from './utils.mjs';

export default class ProductList {
    constructor(category, dataSource, container) {
        this.category = category;
        this.dataSource = dataSource;
        this.container = container;
    }

    template(product) {
        return `
      <article class="product">
        <img src="/images/${product.image}" alt="${product.name}">
        <h3>${product.name}</h3>
        <p>${product.description}</p>
        <span>$${product.price}</span>
      </article>
    `;
    }

    async init() {
        // If dataSource.loadProducts is async, wait for it
        if (this.dataSource.loadProducts) {
            await this.dataSource.loadProducts();
        }
        const products = this.dataSource.getAll();
        renderListWithTemplate(this.template, this.container, products, 'afterbegin', true);
    }
}
