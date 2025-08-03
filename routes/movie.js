const express = require("express");
let router = express.Router();
let Movie=require('../models/movie')

// APIs
// GET API
router.get('/', async(req, res) => {
    try{
        const data = await Movie.find()
        if(data){
            res.status(200).json(data)
        }else{
            res.status(200).json({message:"No data found"})
        }
    }catch(err){
        res.status(500).json({message:err.message||"Internal server error"})
    }
})

// GET API by id
router.get('/:id',async(req,res)=>{
    try{
        const data = await Movie.findOne({ id: req.params.id })
        if(data){
            res.status(200).json(data)
        }else{
            res.status(200).json({message:"Movie not found"})
        }
    }catch(err){
        res.status(500).json({message:err.message||"Internal server error"})
    }
})

// POST API
router.post('/', async(req, res) => {
    try{
        const newMovie = new Movie(req.body)
        const savedMovie = await newMovie.save()
        res.status(201).json(savedMovie)
    }catch(err){
        res.status(500).json({message:err.message||"Internal server error"})
    }
})

// PUT API
router.put('/:id', async(req, res) => {
    try{
        const updatedMovie = await Movie.findOneAndUpdate(
            { id: req.params.id },
            req.body,
            { new: true, runValidators: true }
        )
        if(updatedMovie){
            res.status(200).json(updatedMovie)
        }else{
            res.status(404).json({message:"Movie not found"})
        }
    }catch(err){
        res.status(500).json({message:err.message||"Internal server error"})
    }
})

// DELETE API
router.delete('/:id',async(req,res)=>{
    try{
        const data = await Movie.deleteOne({id:req.params.id})
        if(data){
            res.status(200).json({message:"Movie deleted successfully"})
        }else{
            res.status(200).json({message:"Movie not found"})
        }
    }catch(err){
        res.status(500).json({message:err.message||"Internal server error"})
    }
})


module.exports = router;
