const Track = require('../models/track')

async function create(req, res) {
    try {
        const createTrack = await Track.create(req.body)
        res.status(201).json(createTrack)

    }
    catch (error) {
        console.log(error)
        res.status(500).json({ error: error.message })


    }

}

async function index(req, res) {
    try {
        const alltracks = await Track.find()
        res.status(200).json(alltracks)

    }
    catch (error) {
        console.log(error)
        res.status(500).json({ error: error.message })

    }

}

async function show(req, res) {
    try {
        const track = await Track.findById(req.params.id)
        if (track) {
            res.status(200).json(track)
        }
        else {
            res.sendStatus(404)
        }


    }
    catch (error) {
        console.log(error)
        res.status(500).json({ error: error.message })

    }

}

async function update(req,res){
    try {
        const track = await Track.findByIdAndUpdate(req.params.id,req.body,{new:true})
        if (track) {
            res.status(200).json(track)
        }
        else {
            res.sendStatus(404)
        }


    }
    catch (error) {
        console.log(error)
        res.status(500).json({ error: error.message })

    }
    
}

async function deleteTrack(req,res){
    try {
        const track = await Track.findByIdAndDelete(req.params.id)
        if (track) {
            res.status(200).json(track)
        }
        else {
            res.sendStatus(404)
        }


    }
    catch (error) {
        console.log(error)
        res.status(500).json({ error: error.message })

    }

}

module.exports = {
    create,
    index,
    show,
    update,
    deleteTrack

}