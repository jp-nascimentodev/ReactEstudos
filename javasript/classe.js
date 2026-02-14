class Product {
    constructor(name, price) {
        this.name = name;
        this.price = price;
    }

    productWithDiscout(discount) {
        return this.price * (1 - discount);
    }
}

//ARRAY DE OBJETOS
const products = [
    new Product('Shirt', 20),
    new Product('Pants', 40),
    new Product('Shoes', 60)
]

products[1].productWithDiscout(0.1)


//HERANÇA
class Vehicle extends Product {
    constructor(name, price, brand) {
        super(name, price);
        this.brand = brand;
    }
    productWithDiscout(discount) {
        super.productWithDiscout(discount);
    }
}