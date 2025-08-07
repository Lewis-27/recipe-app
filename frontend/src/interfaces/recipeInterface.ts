export interface RecipeInterface {
  id: number;
  name: string;
  ingredients: string;
  directions: string;
}

export interface RecipeBodyInterface {
  name: string;
  ingredients: string;
  directions: string;
}
