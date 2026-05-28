import { Component, OnInit } from '@angular/core';
import { CommonModule, CurrencyPipe, TitleCasePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { 
  IonHeader, IonToolbar, IonTitle, IonContent, IonGrid, IonRow, IonCol, 
  IonCard, IonCardHeader, IonCardTitle, IonCardContent, 
  IonBadge, IonButton, IonSearchbar, IonChip, IonSkeletonText
} from '@ionic/angular/standalone';
import { ProductService, Product } from '../services/product.service';
import { RatingStarsPipe } from '../pipes/rating-stars.pipe';
import { CardHoverDirective } from '../directives/card-hover.directive';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: true,
  imports: [
    CommonModule, 
    FormsModule,
    IonHeader, IonToolbar, IonTitle, IonContent, IonGrid, IonRow, IonCol, 
    IonCard, IonCardHeader, IonCardTitle, IonCardContent, 
    IonBadge, IonButton, IonSearchbar, IonChip, IonSkeletonText,
    RatingStarsPipe,
    CardHoverDirective,
    CurrencyPipe,
    TitleCasePipe
  ]
})
export class HomePage implements OnInit {
  products: Product[] = [];
  filteredProducts: Product[] = [];
  categories: string[] = [];
  selectedCategory: string = 'todos';
  searchQuery: string = '';
  isLoading: boolean = true;
  hasError: boolean = false;

  // Stub array for skeleton loading cards
  skeletons = Array(6).fill(0);

  constructor(private productService: ProductService, private router: Router) {}

  ngOnInit() {
    this.loadCategories();
    this.loadProducts();
  }

  loadCategories() {
    this.productService.getCategories().subscribe({
      next: (data) => {
        this.categories = data;
      },
      error: (err) => {
        console.error('Erro ao carregar categorias', err);
      }
    });
  }

  loadProducts() {
    this.isLoading = true;
    this.hasError = false;
    this.productService.getProducts().subscribe({
      next: (data) => {
        this.products = data;
        this.filterProducts();
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Erro ao carregar produtos', err);
        this.isLoading = false;
        this.hasError = true;
      }
    });
  }

  selectCategory(category: string) {
    this.selectedCategory = category;
    this.filterProducts();
  }

  onSearch(event: any) {
    this.searchQuery = event.target?.value || '';
    this.filterProducts();
  }

  filterProducts() {
    let tempProducts = this.products;

    // Filter by category if not 'todos'
    if (this.selectedCategory !== 'todos') {
      tempProducts = tempProducts.filter(p => p.category === this.selectedCategory);
    }

    // Filter by search query text match
    if (this.searchQuery.trim() !== '') {
      const query = this.searchQuery.toLowerCase();
      tempProducts = tempProducts.filter(p => 
        p.title.toLowerCase().includes(query) || 
        p.description.toLowerCase().includes(query)
      );
    }

    this.filteredProducts = tempProducts;
  }

  // Navigates to the details page, passing the ID via route parameter
  viewDetails(productId: number) {
    this.router.navigate(['/product', productId]);
  }
}
