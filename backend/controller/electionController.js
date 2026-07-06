const HttpError = require("../model/ErrorModel");
const { v4: uuid } = require('uuid');
const path = require('path');
const ElectionModel = require('../model/electionModel');
const CandidateModel = require('../model/candidatesModel')
const cloudinary = require('../utils/cloudinary');

const addElection = async (req, res, next) => {
    try {
        // only admin add election
        if (!req.user.isAdmin) {
          return next(new HttpError("Only an admin can perform this action", 403));
        }

        const { title, description } = req.body;
        if (!title || !description) {
            return next(new HttpError("Fill in all fields", 422));
        }

        if (!req.files || !req.files.thumbnail) {
            return next(new HttpError("Choose a thumbnail", 422));
        }

        const { thumbnail } = req.files;

        // image should be less than 1MB
        if (thumbnail.size > 1000000) {
            return next(new HttpError("File size too big. Should be less than 1MB", 422));
        }

        // Rename the image
        let fileNameParts = thumbnail.name.split(".");
        const extension = fileNameParts.pop();
        const baseName = fileNameParts.join(".");
        const fileName = `${baseName}-${uuid()}.${extension}`;

        const uploadPath = path.join(__dirname, '..', 'uploads', fileName);

        // Move the file to local uploads folder
        await new Promise((resolve, reject) => {
            thumbnail.mv(uploadPath, (err) => {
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

        // Save election to DB
        const newElection = await ElectionModel.create({
            title,
            description,
            thumbnail: result.secure_url
        });

        return res.status(201).json(newElection);

    } catch (err) {
        console.error("Error in adding election", err);
        return next(new HttpError("Couldn't add election", 500));
    }
};





// ========================= get all elections ================
//Get : api/elections
//PROTECTED
const getElections = async (req, res, next) => {
    try {
        const elections = await ElectionModel.find();
        res.status(200).json(elections)

    } catch (err) {
        console.error("Error in getting elections", err);
        return next(new HttpError("Couldn't get elections", 500));
    }
}








// ========================= get one election ================
//POST : api/elections/:id
//PROTECTED
const getElection = async (req, res, next) => {
    try {
        const { id } = req.params;
        const election = await ElectionModel.findById(id)
        res.status(200).json(election)

    } catch {
        console.error("Error in getting election", err);
        return next(new HttpError("Couldn't get election", 500));
    }
}









// ========================= Get election candidate ================
//POST : api/elections/:id/candidate
//PROTECTED
const getCandidatesOfElection = async (req, res, next) => {
    try {
        const { id } = req.params
        const candidates = await CandidateModel.find({ election: id })
        res.status(200).json(candidates)

    } catch (error) {
        console.error("Error in getting candidates of election", err);
        return next(new HttpError("Couldn't get election candidates", 500));
    }
}








// ========================= Get Voters of election e================
//POST : api/elections/:id/voters
//PROTECTED
const getElectionVoters = async (req, res, next) => {
    try {
        const { id } = req.params;
        const response = await ElectionModel.findById(id).populate('voters')
        res.status(200).json(response.voters)

    } catch (error) {
        console.error("Error in getting voters of election", err);
        return next(new HttpError("Couldn't get election voters", 500));
    }
}








// ========================= remove election================
//Delete : api/elections/:id
//PROTECTED(only admin)
const removeElection = async (req, res, next) => {
    try {

         // only admin add election
        if (!req.user.isAdmin) {
          return next(new HttpError("Only an admin can perform this action", 403));
        }
        
        const {id} = req.params;
        await ElectionModel.findByIdAndDelete(id)
        // delete candidate that belong to this election
        await CandidateModel.deleteMany({election: id})

        res.status(200).json("Election deleted sucessfully", 200)
        
    } catch (error) {
         console.error("Error deteting election", err);
        return next(new HttpError("Couldn't delete election", 500));
    }
}




// ========================= update election ================
//PATCH : api/elections/:id
//PROTECTED
// const updateElection = async (req, res, next) => {
//     try {

//         // only admin add election
//         if (!req.user.isAdmin) {
//           return next(new HttpError("Only an admin can perform this action", 403));
//         }
//         const { id } = req.params;
//         const { title, description } = req.body;''
//         //  Declare updateData early
//         const updateData = {};

//         // Only include fields that are actually provided
//         if (title?.trim()) updateData.title = title.trim();
//         if (description?.trim()) updateData.description = description.trim();

//         if (req.files?.thumbnail) {
//             const { thumbnail } = req.files;

//             // Check image size
//             if (thumbnail.size > 1000000) {
//                 return next(new HttpError("Image size should be less than 1MB", 422));
//             }

//             // Rename file
//             const parts = thumbnail.name.split(".");
//             const extension = parts.pop();
//             const baseName = parts.join(".");
//             const fileName = `${baseName}-${uuid()}.${extension}`;

//             const uploadPath = path.join(__dirname, "..", "uploads", fileName);

//             // Move file to uploads folder using Promise
//             await new Promise((resolve, reject) => {
//                 thumbnail.mv(uploadPath, (err) => {
//                     if (err) reject(err);
//                     else resolve();
//                 });
//             });

//             // Upload to Cloudinary
//             const result = await cloudinary.uploader.upload(uploadPath, {
//                 resource_type: "image",
//             });

//             if (!result.secure_url) {
//                 return next(
//                     new HttpError("Image upload to Cloudinary was not successful", 422)
//                 );
//             }

//             updateData.thumbnail = result.secure_url;
//         }

//         // Update election
//         // Update election with only the fields we want
//         const updatedElection = await ElectionModel.findByIdAndUpdate(id, updateData, { new: true });

//         res.json({ message: "Election updated successfully" });
//     } catch (error) {
//         console.error("Error in updating election", error);
//         return next(new HttpError("Couldn't update election", 500));
//     }
// };

const updateElection = async (req, res, next) => {
  try {
    // only admin add election
    if (!req.user.isAdmin) {
      return next(new HttpError("Only an admin can perform this action", 403));
    }

    const { id } = req.params;

    // ✅ Check if req.body is present
    if (!req.body) {
      return next(new HttpError("Missing request body", 400));
    }

    const { title, description } = req.body;

    const updateData = {};

    if (title?.trim()) updateData.title = title.trim();
    if (description?.trim()) updateData.description = description.trim();

    if (req.files?.thumbnail) {
      const { thumbnail } = req.files;

      if (thumbnail.size > 1000000) {
        return next(new HttpError("Image size should be less than 1MB", 422));
      }

      const parts = thumbnail.name.split(".");
      const extension = parts.pop();
      const baseName = parts.join(".");
      const fileName = `${baseName}-${uuid()}.${extension}`;

      const uploadPath = path.join(__dirname, "..", "uploads", fileName);

      await new Promise((resolve, reject) => {
        thumbnail.mv(uploadPath, (err) => {
          if (err) reject(err);
          else resolve();
        });
      });

      const result = await cloudinary.uploader.upload(uploadPath, {
        resource_type: "image",
      });

      if (!result.secure_url) {
        return next(
          new HttpError("Image upload to Cloudinary was not successful", 422)
        );
      }

      updateData.thumbnail = result.secure_url;
    }

    const updatedElection = await ElectionModel.findByIdAndUpdate(
      id,
      updateData,
      { new: true }
    );

    res.json({ message: "Election updated successfully" });
  } catch (error) {
    console.error("Error in updating election", error);
    return next(new HttpError("Couldn't update election", 500));
  }
};


module.exports = { updateElection, removeElection, getElectionVoters, getCandidatesOfElection, getElection, getElections, addElection }