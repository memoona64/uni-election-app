const HttpError = require("../model/ErrorModel");
const { v4: uuid } = require('uuid');
const path = require('path');
const ElectionModel = require('../model/electionModel');
const CandidateModel = require('../model/candidatesModel')
const voterModel = require('../model/voterModel')
const cloudinary = require('../utils/cloudinary');
const { default: mongoose } = require("mongoose");




// ========================= Add candidate n================
//Post : api/candidates
//PROTECTED(only admin)
const addCandidate = async (req, res, next) => {
    try {
        if (!req.user.isAdmin) {
            return next(new HttpError("Only an admin can perform this action", 403));
        }

        const { fullName, motto, currentElection } = req.body;
        if (!fullName || !motto) {
            return next(new HttpError("Fill in all fields", 422));
        }

        if (!req.files || !req.files.image) {
            return next(new HttpError("Choose an image", 422));
        }

        const image = req.files.image;

        // Check file size
        if (image.size > 10000000) {
            return next(new HttpError("Image size should be less than 1MB", 422));
        }

        // Rename the image
        const fileNameParts = image.name.split(".");
        const extension = fileNameParts.pop();
        const baseName = fileNameParts.join(".");
        const fileName = `${baseName}-${uuid()}.${extension}`;

        // Upload file to uploads folder
        const uploadPath = path.join(__dirname, '..', 'uploads', fileName);

        await new Promise((resolve, reject) => {
            image.mv(uploadPath, (err) => {
                if (err) reject(err);
                else resolve();
            });
        });

        // Upload to Cloudinary
        const result = await cloudinary.uploader.upload(uploadPath, {
            resource_type: "image"
        });

        if (!result.secure_url) {
            return next(new HttpError("Couldn't upload image to Cloudinary", 422));
        }

        // Create candidate (but do not save yet)
        const newCandidate = new CandidateModel({
            fullName,
            motto,
            image: result.secure_url,
            election: currentElection
        });

        const election = await ElectionModel.findById(currentElection);
        if (!election) {
            return next(new HttpError("Election not found", 404));
        }

        // Transaction to save candidate and update election
        const sess = await mongoose.startSession();
        sess.startTransaction();

        await newCandidate.save({ session: sess });
        election.candidates.push(newCandidate);
        await election.save({ session: sess });

        await sess.commitTransaction();
        sess.endSession();

        res.status(201).json("Candidate added successfully");

    } catch (error) {
        console.error("Error in adding candidate", error);
        return next(new HttpError("Couldn't add candidate", 500));
    }
};





// ========================= Get candidate n================
//GET : api/candidates/:id
//PROTECTED
const getCandidate = async (req, res, next) => {
    try {
        const { id } = req.params;
        const candidate = await CandidateModel.findById(id)
        res.json(candidate)

    } catch (error) {
        console.error("Error in getting a candidate", error);
        return next(new HttpError("Couldn't get candidate", 500));
    }
}





// =========================  candidate n================
//Post : api/candidates/:id
//PROTECTED(only admin)
const removeCandidate = async (req, res, next) => {
    try {
        if (!req.user.isAdmin) {
            return next(new HttpError("Only an admin can perform this action", 403));
        }

        const { id } = req.params;
        console.log("Candidate ID:", id);

        let currentCandidate = await CandidateModel.findById(id).populate("election");
        if (!currentCandidate) {
            console.log("Candidate not found");
            return next(new HttpError("Could not delete candidate", 422));
        }

        console.log("Found candidate:", currentCandidate.fullName);

        const sess = await mongoose.startSession();
        sess.startTransaction();

        await currentCandidate.deleteOne({ session: sess });
        console.log("Candidate deleted from Candidate collection");

        if (!currentCandidate.election) {
            console.log("No election linked to candidate");
            await sess.abortTransaction();
            return next(new HttpError("Election not found for candidate", 404));
        }

        currentCandidate.election.candidates.pull(currentCandidate._id);
        await currentCandidate.election.save({ session: sess });
        console.log("Candidate removed from election.candidates");

        await sess.commitTransaction();
        sess.endSession();

        res.status(200).json("Candidate deleted successfully");

    } catch (error) {
        console.error("Error in deleting candidate", error);
        return next(new HttpError("Couldn't delete candidate", 500));
    }
};






// ========================= Vote candidate n================
//Patch : api/candidates/:id
//PROTECTED
const voteCandidate = async (req, res, next) => {
    try {
        const { id: candidateId } = req.params;
        const { selectedElection } = req.body;

        // Validate candidate
        const candidate = await CandidateModel.findById(candidateId);
        if (!candidate) {
            return next(new HttpError("Candidate not found", 404));
        }

        // Check if candidate belongs to the election
        if (String(candidate.election) !== String(selectedElection)) {
            return next(new HttpError("Candidate does not belong to the selected election.", 400));
        }

        // Start transaction
        const sess = await mongoose.startSession();
        sess.startTransaction();

        // Get the voter
        const voter = await voterModel.findById(req.user.id).session(sess);
        if (!voter) {
            await sess.abortTransaction();
            sess.endSession();
            return next(new HttpError("Voter not found", 404));
        }

        // Check if already voted
        if (voter.votedElections.includes(selectedElection)) {
            await sess.abortTransaction();
            sess.endSession();
            return next(new HttpError("You have already voted in this election.", 403));
        }

        // Get the election
        const election = await ElectionModel.findById(selectedElection).session(sess);
        if (!election) {
            await sess.abortTransaction();
            sess.endSession();
            return next(new HttpError("Election not found", 404));
        }

        // Update vote count (inside transaction)
        const newVoteCount = (candidate.voteCount || 0) + 1;
        await CandidateModel.findByIdAndUpdate(
            candidateId,
            { voteCount: newVoteCount },
            { new: true, session: sess }
        );

        // Update relationships
        election.voters.push(voter._id);
        voter.votedElections.push(election._id);

        await election.save({ session: sess });
        await voter.save({ session: sess });

        await sess.commitTransaction();
        sess.endSession();

        res.status(200).json(voter.votedElections);
    } catch (error) {
        console.error("Error in voting for candidate", error);
        return next(new HttpError("Couldn't vote for candidate", 500));
    }
};


module.exports = { addCandidate, getCandidate, removeCandidate, voteCandidate }