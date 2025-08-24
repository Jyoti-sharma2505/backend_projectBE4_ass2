const {initilizationData}=require("./db/db.connect");
const Recipe=require("./models/recipe.models");
initilizationData();

const express=require("express");
const app=express();
app.use(express.json());
const cors=require("cors");
app.use(cors());

async function addNewRecipe(newRecipe){
    try{
  const recipe= new Recipe(newRecipe);
  const saveRecipe= await recipe.save();
  return saveRecipe;
    }catch(error){
        throw error
    }
}
app.post("/recipes",async(req,res)=>{
    try{
   const recipeName=await addNewRecipe(req.body);
   console.log(req.body)
   if(recipeName){
    res.status(200).json({message:"Added successfully",recipe:recipeName})
   }else{
    res.status(404).json({error:"Not Found Data"})
   }
    }catch(error){
        res.status(500).json({error:"Failed data not get Recipe"})
    }
})
//Question 6:
async function readAllRecipe(){
    try{
  const readRecipe=await Recipe.find();
  return readRecipe;
    }catch(error){
        throw error;
    }
}
app.get("/recipes",async(req,res)=>{
    try{
  const recipeAll = await readAllRecipe();
  if(recipeAll){
    res.status(200).json({message:"Ger All recipe data",recipe:recipeAll})
  }else{
    res.status(404).json({error:"Not found recipe"})
  }
    }catch(error){
        res.status(500).json({error:"failed Not get data"})
    }
})
//Question 7:
async function getRecipeByTitle(recipeTitle){
    try{
  const getRecipe=await Recipe.findOne({title:recipeTitle});
  return getRecipe;
    }catch(error){
        throw error;
    }
}
app.get("/recipes/:recipeTitle",async(req,res)=>{
    try{
   const recipeGet = await getRecipeByTitle(req.params.recipeTitle);
   if(recipeGet){
    res.status(200).json({message:"Get Recipe successfully",recipe:recipeGet});
   }else{
    res.status(404).json({error:"Not found recipe"})
   }
    }catch(error){
        res.status(500).json({error:"Failed not get recipe"})
    }
})

//Question 8:
async function getRecipeByAuthor(recipeAuthor){
    try{
  const recipeGet = await Recipe.find({author:recipeAuthor});
  return recipeGet
    }catch(error){
        throw error;
    }
}
app.get("/recipes/author/:authorName",async(req,res)=>{
    try{
   const recipeAll =await getRecipeByAuthor(req.params.authorName);
   if(recipeAll){
    res.status(200).json({message:"Get data successfully",recipe:recipeAll})
   }else{
    res.status(404).json({error:"Not found recipe"})
   }
    }catch(error){
        res.status(500).json({error:"Failed not get recipe"})
    }
})

//Question 9:
async function getRecipeByDifficult(recipeDeficulty){
    try{
   const recipeGet = await Recipe.find({difficulty:recipeDeficulty});
   return recipeGet;
    }catch(error){
        throw error;
    }
}
app.get("/recipes/difficulty/:recipeDifficulty",async(req,res)=>{
    try{
  const recipeGet = await getRecipeByDifficult(req.params.recipeDifficulty);
  if(recipeGet){
    res.status(200).json({message:"Get Recipe successfully",recipe:recipeGet});
  }else{
    res.status(404).json({error:"Not Found recipe"})
  }
    }catch(error){
        res.status(500).json({error:"Failed not get recipe"})
    }
});

//Question 10:
async function getRecipeById(recipeId,updateDifficulty){
    try{
  const recipeById = await Recipe.findByIdAndUpdate(recipeId,updateDifficulty,{new:true});
  return recipeById
    }catch(error){
        throw error;
    }
}
app.post("/recipe/:recipeId",async(req,res)=>{
    try{
   const recipeUpdate =await getRecipeById(req.params.recipeId,req.body);
   if(recipeUpdate){
    res.status(200).json({message:"Updated Successfully",recipe:recipeUpdate})
   }else{
    res.status(404).json({error:"Recipe not found"})
   }
    }catch(error){
        res.status(500).json({error:"Failed not get recipe"})
    }
})

//Question 11:
async function getAllRecipeUpdate(recipeTitle,updateAll){
    try{
   const recipeGet = await Recipe.findOneAndUpdate({title:recipeTitle},updateAll,{new:true});
//    console.log(recipeGet)
   return recipeGet;
    }catch(error){
        throw error;
    }
}
app.post("/recipes/title/:recipeTitle",async(req,res)=>{
    try{
  const recipeAll = await getAllRecipeUpdate(req.params.recipeTitle,req.body);
  if(recipeAll){
    res.status(200).json({message:"Updated successfully",recipe:recipeAll})
  }else{
    res.status(404).json({error:"Recipe not found"})
  }
    }catch(error){
        res.status(500).json({error:"Failed not get recipe"})
    }
})

//Question 11:
async function deteleRecipeById(recipeId){
    try{
   const deleteRecipe = await Recipe.findByIdAndDelete(recipeId);
   return deleteRecipe;
    }catch(error){
        throw error;
    }
}
app.delete("/recipes/:recipeId",async(req,res)=>{
    try{
   const deteteRecipe = await deteleRecipeById(req.params.recipeId);
   if(deteteRecipe){
    res.status(200).json({mesage:"Deleted Successfully",recipe:deteteRecipe})
   }else{
    res.status.json({error:"Not found Recipe"})
   }
    }catch(error){
        res.status(500).json({error:"Failed not get data"})
    }
})


app.get("/",(req,res)=>{
    res.send("Connected Successfully")
});

const PORT=3000;
app.listen(PORT,()=>{
    console.log("Server running on port",PORT)
})