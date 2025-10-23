import { Request, Response } from "express";
import { UserModel } from "../models/UserModel";

//Read user by Name
export const readUserByName = async (req: Request, res: Response) => {
  let id = req.params["userId"];
  console.log(id);
  let user = await UserModel.findById(id).populate({
    path: "cart",
    populate: { path: "productId", model: "product" },
  });
  console.log(user);
};

//Add product to cart
export const addToCart = async (req: Request, res: Response) => {
  // Find the User
  //Check cart for the given productId
  //If the product is not there in cart, push it as new element
  //If product found in cart, then increment count by 1
};
