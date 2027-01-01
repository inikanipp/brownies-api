export class CreateOrderDto {
    user_id         : string;
    customer_name   : string;
    customer_phone  : string;
    note            : string;
    total_price     : number;
    dp_amount       : number;
    pickup_date     : string;

    products        : {
        product_id  : string;
        quantity    : number;
        price       : number;
    }[];
  
}
