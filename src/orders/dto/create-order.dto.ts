export class CreateOrderDto {
    userId         : string;
    customerName   : string;
    customerPhone  : string;
    notes            : string;
    totalPrice     : number;
    dpAmount       : number;
    pickupDate     : string;

    products        : {
        productId  : string;
        quantity    : number;
        price       : number;
    }[];
  
}
