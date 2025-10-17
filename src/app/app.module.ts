import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { AppComponent } from './app.component';
import { HeaderComponent } from './components/header/header.component';
import { FooterComponent } from './components/footer/footer.component';
import { HomeComponent } from './pages/home/home.component';
import { CarouselComponent } from './components/carousel/carousel.component';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { SearchComponent } from './components/search/search.component';
import { RouterModule } from '@angular/router';
import { OrdersComponent } from './components/orders/orders.component';
import { StocksComponent } from './components/stocks/stocks.component';
import { EventsComponent } from './components/events/events.component';
import { SalesComponent } from './components/sales/sales.component';
import { ShopComponent } from './components/shop/shop.component';
import { LoginComponent } from './pages/login/login.component'; 
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { ToastrModule } from 'ngx-toastr';

@NgModule({
    declarations: [
        AppComponent,
        HeaderComponent,
        FooterComponent,
        HomeComponent,
        CarouselComponent,
        SearchComponent,
        OrdersComponent,
        StocksComponent,
        EventsComponent,
        SalesComponent,
        ShopComponent,
        LoginComponent
    ],
    imports: [
        BrowserModule,
        CommonModule,
        HttpClient,
        FormsModule,
        RouterModule,
        FontAwesomeModule,
        NoopAnimationsModule,
        BrowserAnimationsModule,
        ToastrModule.forRoot()

    ],
    providers: [HttpClient, FontAwesomeModule],
    bootstrap: [AppComponent]
})
export class AppModule { }





