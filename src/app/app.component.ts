import { Component, OnInit } from '@angular/core';

interface Product {
  product_ID: number;
  product_name: string;
  image: string;
  quantity: number;
  price: number;
  category: string;
  dateAdded: Date;
}

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {
  title = 'Product App';
  searchQuery: string = '';

  // Updated to support multiple sorting options
  // Options: 'dateNewest' | 'dateOldest' | 'nameAsc' | 'nameDesc' | 'categoryAsc' | 'categoryDesc'
  sortBy: string = 'dateNewest';

  products: Product[] = [];
  filteredProducts: Product[] = [];

  newProduct: Partial<Product> = {
    product_ID: undefined,
    product_name: '',
    image: '',
    quantity: 0,
    price: 0,
    category: ''
  };

  ngOnInit() {
    this.applyFilterAndSort();
  }

  onSearchChange() {
    this.applyFilterAndSort();
  }

  onSortChange() {
    this.applyFilterAndSort();
  }

  applyFilterAndSort() {
    const cleanQuery = this.searchQuery ? this.searchQuery.trim().toLowerCase() : '';

    // 1. Filter the products first
    let result = this.products.filter(p => {
      if (!cleanQuery) return true; // If no query, keep everything

      const nameMatch = p.product_name ? p.product_name.toLowerCase().includes(cleanQuery) : false;
      const catMatch = p.category ? p.category.toLowerCase().includes(cleanQuery) : false;
      return nameMatch || catMatch;
    });

    // 2. Sort the filtered results based on the chosen criteria
    result.sort((a, b) => {
      switch (this.sortBy) {
        // Date Sorting
        case 'dateNewest':
          return b.dateAdded.getTime() - a.dateAdded.getTime();
        case 'dateOldest':
          return a.dateAdded.getTime() - b.dateAdded.getTime();

        // Name Sorting (case-insensitive)
        case 'nameAsc':
          return a.product_name.localeCompare(b.product_name);
        case 'nameDesc':
          return b.product_name.localeCompare(a.product_name);

        // Category Sorting (case-insensitive)
        case 'categoryAsc':
          return a.category.localeCompare(b.category);
        case 'categoryDesc':
          return b.category.localeCompare(a.category);

        default:
          return 0;
      }
    });

    // 3. Assign to the filtered array
    this.filteredProducts = [...result];
  }

  addProduct() {
    if (!this.newProduct.product_name || !this.newProduct.category) {
      alert('Please fill out the Product Name and Category.');
      return;
    }

    let finalImagePath = this.newProduct.image ? this.newProduct.image.trim() : '';
    if (!finalImagePath || finalImagePath.toUpperCase().startsWith('C:')) {
      finalImagePath = 'https://picsum.photos/200/150';
    }

    const productToAdd: Product = {
      product_ID: this.newProduct.product_ID || Date.now(),
      product_name: this.newProduct.product_name,
      image: finalImagePath,
      quantity: this.newProduct.quantity ?? 0,
      price: this.newProduct.price ?? 0,
      category: this.newProduct.category,
      dateAdded: new Date()
    };

    this.products.push(productToAdd);
    this.applyFilterAndSort();
    this.resetForm();
  }

  resetForm() {
    this.newProduct = {
      product_ID: undefined,
      product_name: '',
      image: '',
      quantity: 0,
      price: 0,
      category: ''
    };
  }
}
