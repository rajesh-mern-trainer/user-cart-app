{
    "name":"",
    "email":"",
     "cart":[ { productId:"",count:}]
}

{
    "productName:"",
    "price":2323,
    
}



Adding product to cart
----------------------
Client req:
   PUT http://localhost:8080/user-api/<user-id>

  {
    "productId":"",
    "count":1
  }

1. Find the User
2. Check cart for the given productId
3. If the product is not there in cart, push it as new element
4. If product found in cart, then increment count by 1 

