const express = require('express')
const router = express.Router()
const trackControllers = require('../controllers/track')


router.post('/', trackControllers.create )
router.get('/',trackControllers.index)
router.get('/:id',trackControllers.show)
router.put('/:id', trackControllers.update)
router.delete('/:id',trackControllers.deleteTrack)


module.exports = router