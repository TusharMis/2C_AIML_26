class Product {
  constructor(productId, productName, price) {
    this.productId = productId;
    this.productName = productName;
    this.price = price;
  }
  getDiscountedPrice(discountPercentage) {
    return this.price - (this.price * (discountPercentage / 100));
  }
  static compareProducts(p1, p2) {
    if (p1.price > p2.price) {
      console.log(`Higher priced product: ${p1.productName} (${p1.price})`);
    } else if (p2.price > p1.price) {
      console.log(`Higher priced product: ${p2.productName} (${p2.price})`);
    } else {
      console.log(`Both products have the same price: ${p1.price}`);
    }
  }
  displayDetails() {
    console.log(`Product ID: ${this.productId}`);
    console.log(`Product Name: ${this.productName}`);
    console.log(`Price: ₹${this.price}`);
  }
}
class Electronics extends Product {
  constructor(productId, productName, price, warranty) {
    super(productId, productName, price);
    this.warranty = warranty; 
  }
  displayDetails() {
    super.displayDetails(); 
    console.log(`Warranty: ${this.warranty}`);
  }
}
const book = new Product("P101", "JavaScript Guide", 450);
const laptop = new Electronics("E202", "Gaming Laptop", 75000, "2 Years");

console.log("--- Product Details ---");
book.displayDetails();
console.log(`Discounted Price (10% off): ${book.getDiscountedPrice(10)}`);

console.log("\n--- Electronics Details ---");
laptop.displayDetails();
console.log(`Discounted Price (15% off): ${laptop.getDiscountedPrice(15)}`);

console.log("\n--- Price Comparison ---");
Product.compareProducts(book, laptop);