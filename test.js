const jwt = require("jsonwebtoken");
const secretKey = "rahasia";

const user = {
  id: 1,
  username: "Syahrul Mubarok",
};

// Membuat token yang berlaku selama 1 jam
const token = jwt.sign(user, secretKey, { expiresIn: "1h" });

console.log("Token:", token);
