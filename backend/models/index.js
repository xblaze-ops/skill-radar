
const mongoose = require("mongoose");

// STUDENT USER MODEL
const userSchema = new mongoose.Schema({
  googleId: {
    type: String,
    required: true,
    unique: true
  },

  full_name: {
    type: String,
    required: true,
    trim: true
  },

  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true
  },

  picture: {
    type: String,
    default: ""
  },

  phone: {
    type: String,
    default: ""
  },

  location: {
    type: String,
    default: ""
  },

  college: {
    type: String,
    default: ""
  },

  course: {
    type: String,
    default: ""
  },

  study_year: {
    type: String,
    default: ""
  },

  linkedin: {
    type: String,
    default: ""
  },

  github: {
    type: String,
    default: ""
  },

  bio: {
    type: String,
    maxlength: 500,
    default: ""
  }

}, { timestamps: true });


// CAREER MODEL
const careerSchema = new mongoose.Schema({
  career_id: {
    type: Number,
    required: true,
    unique: true
  },

  career_name: {
    type: String,
    required: true
  },

  description: String,
  icon: String,

  skills: [{
    skill_id: Number,
    skill_name: String,
    category: String,

    required_level: {
      type: Number,
      min: 0,
      max: 100
    }
  }]

}, { timestamps: true });


// ASSESSMENT MODEL
const assessmentSchema = new mongoose.Schema({
  user_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },

  career_id: Number,
  career_name: String,

  results: [{
    skill_id: Number,
    skill_name: String,

    current_level: {
      type: Number,
      min: 0,
      max: 100
    },

    required_level: {
      type: Number,
      min: 0,
      max: 100
    }
  }],

  test_summary: {
    question_count: { type: Number, min: 0 },
    correct_answers: { type: Number, min: 0 },
    score_percent: { type: Number, min: 0, max: 100 },
    time_taken_seconds: { type: Number, min: 0 },
    auto_submitted: { type: Boolean, default: false }
  }

}, { timestamps: true });


// EXPORT MODELS
module.exports = {
  User: mongoose.model("User", userSchema),
  Career: mongoose.model("Career", careerSchema),
  Assessment: mongoose.model("Assessment", assessmentSchema)
};
