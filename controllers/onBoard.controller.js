import OnBoardDetail from "../models/Onboard.Detail.model.js";
import Joi from "joi";

// JOI schema for validation
const detailSchema = Joi.object({
  userId: Joi.string().required(),
  fieldOfSpecialization: Joi.array().items(Joi.string().valid('Cardiology', 'Neurology', 'Other')).required(),
  subSpeciality: Joi.array().items(Joi.string().valid('Pediatric', 'Geriatric', 'Other')),
  certificationName: Joi.string().required(),
  instituteName: Joi.string().required(),
  yearOfCertification: Joi.date().required(),
  institute: Joi.string().required(),
  fromDate: Joi.date().required(),
  toDate: Joi.date().optional(),
  country: Joi.string().valid('India', 'Pakistan', 'Australia').required(),
  state: Joi.string().required(),
  yearsOfExperience: Joi.number().min(0).max(60).required(),
});

export const createDetail = async (req, res) => {
  try {
    // ✅ Validate request body
    const { error, value } = detailSchema.validate(req.body, { abortEarly: false });
    if (error) {
      return res.status(400).json({
        message: "Validation failed",
        errors: error.details.map((e) => e.message),
      });
    }

    // ✅ Save to database
    const detail = await OnBoardDetail.create(value);

    res.status(201).json({
      message: "OnBoard detail created successfully",
      detail,
    });
  } catch (err) {
    res.status(500).json({
      message: "Server error while creating detail",
      error: err.message,
    });
  }
};
