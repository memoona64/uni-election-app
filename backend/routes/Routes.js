const { Router } = require('express');
const { registerVoter, loginVoter, getVoter } = require('../controller/voterController');
const { updateElection, removeElection, getElectionVoters, getCandidatesOfElection, getElection, getElections, addElection } = require('../controller/electionController')
const { addCandidate, getCandidate, removeCandidate, voteCandidate } = require('../controller/CandidateController')
const router = Router();
const authMiddleware = require('../middleware/authMiddleware')
router.post('/voters/register', registerVoter);
router.post('/voters/login', loginVoter);

router.get('/voters/:id', authMiddleware, getVoter);



router.post('/elections', authMiddleware, addElection)
router.get('/elections',authMiddleware, getElections)
router.get('/elections/:id', authMiddleware,getElection)
router.delete('/elections/:id',authMiddleware, removeElection)
router.patch('/elections/:id',authMiddleware, updateElection)
router.get('/elections/:id/candidates',authMiddleware, getCandidatesOfElection)
router.get('/elections/:id/voters',authMiddleware, getElectionVoters)


router.post('/candidate', authMiddleware, addCandidate)
router.get('/candidate/:id',authMiddleware, getCandidate)
router.delete('/candidate/:id', authMiddleware, removeCandidate)
router.patch('/candidate/:id', authMiddleware, voteCandidate)

module.exports = router;
