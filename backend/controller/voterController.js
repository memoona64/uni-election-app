const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')
const VoterModel = require('../model/voterModel')
const HttpError = require('../model/ErrorModel')

// ========================= Register New Voter ================
//POST : api/voters/register
//UNPROTECTED
const registerVoter = async (req, res, next) => {
    try {
        const { fullName, email, password, password2 } = req.body;
        if (!fullName || !email || !password || !password2) {
            return next(new HttpError("fill in all fields.", 422));
        }

        //make all emails lowercased
        const newEmail = email.toLowerCase()

        //check if the email alredy exist in db

        const emailExists = await VoterModel.findOne({ email: newEmail })
        if (emailExists) {
            return next(new HttpError("Email already exist.", 422))
        }

        // make sure password 6+ characters
        if ((password.trim().length) < 6) {
            return next(new HttpError("Password should be atleast 6 characters"))
        }

        //make sure passwords match
        if (password != password2) {
            return next(new HttpError("Passwords do not match"))
        }

        //hash password

        const salt =  await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        // No user/voter should be admin except for one with "memoona@gmail.com"

        let isAdmin = false;
        if (newEmail == 'memoona@gmail.com') {
            isAdmin = true
        }
        //save new voter to db

        const newVoter = await VoterModel.create({ fullName, email: newEmail, password: hashedPassword, isAdmin })
        res.status(201).json(`New voter ${fullName} created`)

    } catch (err) {
    console.error("Error during voter registration:", err);
    return next(new HttpError("Voter registration failed", 422));
}
}



// FUNCTION TO GENERATE TOKINS

const generateToken = (payload) =>{
    const token = jwt.sign(payload, process.env.JWT_SECRET, {expiresIn: '1d'})
    return token;
}





// ========================= Login Voter ================
//POST : api/voters/login
//UNPROTECTED
const loginVoter = async (req, res, next) => {
    try {
        const {email, password} = req.body;
        if(!email || !password){
           return next(new HttpError("Fill in all fields", 422)) 
        }
        const newEmail = email.toLowerCase()
        const voter = await VoterModel.findOne({email: newEmail})

        if(!voter) {
            return next(new HttpError("Invalid credentials.", 422))
        }

        // compare paswords
        const comparePass = await bcrypt.compare(password, voter.password)
        if(!comparePass){
            return next(new HttpError("invalid credentials.", 422))
        }

        const {_id: id, isAdmin, VotedElections} = voter;
        const token = generateToken({id, isAdmin})

        res.json({token, id, VotedElections, isAdmin})


    } catch (err){
        console.error("Error during voter login:", err);
    return next(new HttpError("Voter login failed", 422));
    }
}







// ========================= GET Voter ================
//POST : api/voters/:id
//PROTECTED
const getVoter = async (req, res, next) => {
    try {
        const { id } = req.params;

        const voter = await VoterModel.findById(id).select("-password");

        if (!voter) {
            return next(new HttpError("Voter not found", 404));
        }

        res.json(voter);

    } catch (err) {
        console.error("Error fetching voter:", err);
        return next(new HttpError("Couldn't get voter", 422));
    }
};


module.exports = { registerVoter, loginVoter, getVoter }