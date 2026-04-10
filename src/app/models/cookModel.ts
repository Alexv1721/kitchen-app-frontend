export interface RatingModel {
  ratingValue: number;
  totalRatings?: number;
}
export interface Ingredients {
  id?: number;
  name: string;
  quantity?: string;
}
export interface Foods {
  id?: number;
  foodName?: string;
  recipe?: string;
  ingredients: Ingredients[];
}
export interface CookModel {
  id?: number;
  Channelname: string;
  Cookname: string;
  bio?: string;
  profilePicPath?: string;
  email: string;
  password: string;
  address: string;
  contactNo: string;
  foods: Foods[];
  rating?: RatingModel;
  role: string;
  followers?: number;
  available?: string;
   
}