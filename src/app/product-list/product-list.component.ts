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
  selector: 'app-product-list',
  templateUrl: './product-list.component.html',
  styleUrls: ['./product-list.component.css']
})
export class ProductListComponent implements OnInit {
  searchQuery: string = '';
  sortByDateOrder: string = 'newest';

  // Mock Data to get you started immediately
  products: Product[] = [
    { product_ID: 101, product_name: 'Wireless Mouse', image: 'https://via.placeholder.com/50', quantity: 15, price: 29.99, category: 'Electronics', dateAdded: new Date('2026-01-10') },
    { product_ID: 102, product_name: 'Leather Notebook', image: 'https://via.placeholder.com/50', quantity: 0, price: 12.50, category: 'Stationery', dateAdded: new Date('2026-03-15') },
    { product_ID: 103, product_name: 'Coffee Mug', image: 'https://via.placeholder.com/50', quantity: 42, price: 15.00, category: 'Kitchen', dateAdded: new Date('2026-02-20') }
  ];

  filteredProducts: Product[] = [];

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
    // Filter by search query
    let result = this.products.filter(p =>
      p.product_name.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
      p.category.toLowerCase().includes(this.searchQuery.toLowerCase())
    );

    // Sort by Date
    result.sort((a, b) => {
      if (this.sortByDateOrder === 'newest') {
        return b.dateAdded.getTime() - a.dateAdded.getTime();
      } else {
        return a.dateAdded.getTime() - b.dateAdded.getTime();
      }
    });

    this.filteredProducts = result;
  }
}
