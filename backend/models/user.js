// mongoose schema aur model banane ke liye
const mongoose = require("mongoose");

// bcryptjs password ko encrypt (hash) karne ke liye use hota hai taki database me asli password kabhi save na ho
const bcrypt = require("bcryptjs");

const userSchema = new mongoose.Schema(
  {
    // User ka poora naam
    fullName: {
      type: String,
      required: [true, "Naam zaroori hai"],
      trim: true,
    },
    // Login aur email notifications (approval link / reset link) ke liye unique email
    email: {
      type: String,
      required: [true, "Email zaroori hai"],
      unique: true,
      lowercase: true,
      trim: true,
    },
    // Phone number (optional for super_admin, zaroori for students/staff)
    phone: {
      type: String,
      trim: true,
      default: "",
    },
    // Hashed password — 'select: false' ka matlab hai ki jab bhi User.find() chalega, password security ke liye response me nahi aayega
    password: {
      type: String,
      minlength: [6, "Password kam se kam 6 characters ka hona chahiye"],
      select: false, // Jab zaroorat hogi tabhi .select('+password') karke nikalenge (e.g., Login ke waqt)
    },
    // Role-based access control (RBAC) ke liye 5 fixed roles
    role: {
      type: String,
      enum: ["super_admin", "warden", "matron", "staff", "student"],
      default: "student",
    },
    // Kis hostel se juda hai (Gargi ya Apala ka MongoDB ObjectId)
    // Super Admin ke liye yeh null rahega kyunki woh saare hostels dekhte hain
    hostelId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Hostel", // 'Hostel' model se relation (join/populate karne ke kaam aayega)
      default: null,
    },
    // Profile photo URL (Cloudinary se)
    profilePhoto: {
      type: String,
      default: "",
    },

    // --- STUDENT SPECIFIC FIELDS ---
    studentDetails: {
      rollNumber: { type: String, trim: true, default: "" },
      roomNumber: { type: String, trim: true, default: "" },
      courseBranch: { type: String, trim: true, default: "" }, // e.g., MCA 1st Year
      fatherName: { type: String, trim: true, default: "" },
      motherName: { type: String, trim: true, default: "" },
      // Parents ka email — Leave/Night-out apply hone par alert bhejne ke kaam aayega
      parentEmail: { type: String, trim: true, lowercase: true, default: "" },
      parentPhone: { type: String, trim: true, default: "" },
      permanentAddress: { type: String, trim: true, default: "" },
    },

    // --- STAFF SPECIFIC FIELDS (Guard, Safai, Mess) ---
    staffDetails: {
      staffType: {
        type: String,
        enum: ["guard", "cleaning", "mess", "maintenance", "none"],
        default: "none",
      },
      shiftTiming: { type: String, default: "" }, // e.g., "06:00 AM - 02:00 PM"
    },

    // --- ACCOUNT APPROVAL FLOW (Warden approve karegi tabhi student login kar payega) ---
    approvalStatus: {
      type: String,
      enum: ["pending", "approved", "rejected"],
      // Default 'pending' sirf student registration ke liye; warden/admin seed script se 'approved' banenge
      default: "pending",
    },
    // Kya user ne email par aaya one-time approval link verify karke apna password set kar liya hai?
    isVerified: {
      type: Boolean,
      default: false,
    },

    // --- ONE-TIME APPROVAL LINK & PASSWORD RESET TOKENS ---
    // Jab warden student ko approve karegi, hum ek random secret token generate karke yahan save karenge
    verificationToken: {
      type: String,
      default: null,
      select: false,
    },
    verificationTokenExpiry: {
      type: Date,
      default: null,
      select: false,
    },
    // [NEW Feature] Forgot Password ke liye alag token aur uski expiry (usually 15-30 mins)
    resetPasswordToken: {
      type: String,
      default: null,
      select: false,
    },
    resetPasswordExpiry: {
      type: Date,
      default: null,
      select: false,
    },
    // Account block/unblock karne ke liye (e.g., pass-out student ya transfer hui warden)
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  },
);

// --- MONGOOSE PRE-SAVE HOOK
// async function use karne par 'next' ki zaroorat nahi hoti; function khatam hote hi Mongoose apne aap save kar deta hai
userSchema.pre("save", async function () {
  // Agar password modify nahi hua hai YA password abhi set nahi hai, toh seedha 'return;' karke bahar nikal jao
  if (!this.isModified("password") || !this.password) {
    return;
  }

  // Salt generate kar rahe hain (10 rounds: secure aur fast)
  const salt = await bcrypt.genSalt(10);

  // Plain text password ko hashed string se replace kar rahe hain
  this.password = await bcrypt.hash(this.password, salt);
});

// --- CUSTOM INSTANCE METHOD ---
// Login ke waqt user ke dale hue plain password ko database ke hashed password se compare karne ke liye helper method
userSchema.methods.comparePassword = async function (enteredPassword) {
  // bcrypt.compare true return karega agar password match hua, warna false
  return await bcrypt.compare(enteredPassword, this.password);
};

// 'User' model export kar rahe hain (MongoDB me 'users' collection ban jayega)
module.exports = mongoose.model("user", userSchema);
