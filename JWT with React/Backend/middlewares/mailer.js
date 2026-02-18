// const nodemailer = require("nodemailer");

// const transport = nodemailer.createTransport({
//   host: "smtp.gmail.com",
//   port: 587,
//   secure: false,
//   auth: {
//     user: "heet19125@gmail.com",
//     pass: "ypmsularldlzborq"
//   }
// });


// module.exports.sendOtp = (email,otp)=>{
//     let mailoptions = {
//         to : email,
//         from : "heet19125@gmail.com",
//         subject : "Password Reset OTP",
//         text : `Your password reset otp is ${otp}`
//     }

//     transport.sendMail(mailoptions)
// }




const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 587,
  secure: false,
  auth: {
    user: "heet19125@gmail.com",
    pass: "ypmsularldlzborq"
  }
});

module.exports.sendOtp = async (email, otp) => {
  await transporter.sendMail({
    from: "heet19125@gmail.com",
    to: email,
    subject: "OTP Verification",
    text: `Your OTP is ${otp}`
  });
};