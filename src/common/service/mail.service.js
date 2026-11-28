import { createTransport } from "nodemailer";
import configService from "../../config/config.service.js";


export const transporter = createTransport({
  service: "gmail",
  auth: {
    user: configService.EMAIL_USER,
    pass: configService.EMAIL_PASS,
  },
})

try {
  await transporter.verify();
  console.log("Server is ready to take our messages");
} catch (err) {
  console.error("Verification failed:", err);
}

export const sendMail=async({
  receivers,
  subject,
  html
})=>{
  try {
  let info = await transporter.sendMail({
    from: `Saraha-49<${configService.EMAIL_USER}>`,
    ...receivers,
    subject,
    html
  })
  console.log(info)
} catch (e) {
  console.error(e)
}
}


