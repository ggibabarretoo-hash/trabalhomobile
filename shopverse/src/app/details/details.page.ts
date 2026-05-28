import { Component, OnInit, Input } from '@angular/core';
import { CommonModule, CurrencyPipe, TitleCasePipe } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { 
  IonHeader, IonToolbar, IonTitle, IonContent, IonGrid, IonRow, IonCol, 
  IonBadge, IonButton, IonSpinner, IonButtons, IonBackButton, IonSkeletonText, IonFooter
} from '@ionic/angular/standalone';
import { ProductService, Product } from '../services/product.service';
import { RatingStarsPipe } from '../pipes/rating-stars.pipe';

@Component({
  selector: 'app-details',
  templateUrl: 'details.page.html',
  styleUrls: ['details.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    IonHeader, IonToolbar, IonTitle, IonContent, IonGrid, IonRow, IonCol, 
    IonBadge, IonButton, IonSpinner, IonButtons, IonBackButton, IonSkeletonText, IonFooter,
    RatingStarsPipe,
    CurrencyPipe,
    TitleCasePipe
  ]
})
export class DetailsPage implements OnInit {
  // Injected automatically from the '/product/:id' route parameter
  @Input() id!: string;

  product: Product | null = null;
  isLoading: boolean = true;
  hasError: boolean = false;
  isAddingToCart: boolean = false;
  isBought: boolean = false;

  constructor(private productService: ProductService, private router: Router) {}

  ngOnInit() {
    if (this.id) {
      this.loadProductDetails();
    } else {
      this.hasError = true;
      this.isLoading = false;
    }
  }

  loadProductDetails() {
    this.isLoading = true;
    this.hasError = false;
    this.productService.getProduct(this.id).subscribe({
      next: (data) => {
        this.product = data;
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Erro ao carregar detalhes do produto', err);
        this.isLoading = false;
        this.hasError = true;
      }
    });
  }

  addToCart() {
    this.isAddingToCart = true;
    setTimeout(() => {
      this.isAddingToCart = false;
      alert(`O produto "${this.product?.title}" foi adicionado ao seu carrinho com sucesso! 🛒`);
    }, 1000);
  }

  buyNow() {
    this.isBought = true;
    setTimeout(() => {
      this.isBought = false;
      alert('Compra realizada com sucesso! Obrigado por comprar no ShopVerse! 🎉');
      this.router.navigate(['/home']);
    }, 1500);
  }
}
