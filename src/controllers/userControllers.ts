import { Request, Response } from "express";
import { UserModel } from "../models/UserModel";

//Read user by Name
export const readUserByName = async (req: Request, res: Response) => {
  //get user id
  let uid = req.params["userId"];
  //get user( Its saying, go inside "user doc" , find each "productId" of "cart" array and replace each productId with actual product document)
//   let user = await UserModel.findById(uid).populate({ path: "cart.productId", model: "product" });
 let user = await UserModel.findById(uid).populate("cart.productId");
  //if user not found
  if (user === null) {
    res.status(401).json({ message: "Invalid User" });
  } else {
    res.status(200).json({ message: "user", payload: user });
  }
};

//Add product to cart
export const addToCart = async (req: Request, res: Response) => {
  //Get userId from url path
  let uid = req.params["userId"];
  // console.log(uid)

  //get body of req
  let { productId, count } = req.body;
  console.log("product id", productId);
  // Find the User
  let user = await UserModel.findById(uid);
  if (user === null) {
    res.status(401).json({ message: "User not found" });
  }
  console.log("user is ", user);
  //Check cart for the given productId
  let productInUserCart = user?.cart.find((prodObj) => prodObj.productId == productId);
  console.log("pron in cart:", productInUserCart);

  //If the product is not there in cart, push it as new element
  if (productInUserCart === undefined) {
    await UserModel.findByIdAndUpdate(
      uid,
      { $push: { cart: { productId, count } } },
      { new: true }
    );
    res.status(200).json({ message: "Product not in cart ,hence added" });
  } else {
    //If product found in cart, then increment count by 1
    await UserModel.findOneAndUpdate(
      { _id: uid, "cart.productId": productId },
      { $inc: { "cart.$.count": 1 } },
      { new: true }
    );
    res.status(200).json({ message: "Product already in cart, hence incremented" });
  }
};
