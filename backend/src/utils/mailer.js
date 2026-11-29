// import nodemailer
const nodemailer = require('nodemailer')

// create a tranport channel
const transport = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASSWORD,
  },
})

const sendEmail = async (email, subject, body) => {
  // send the email
  const result = await transport.sendMail({
    from: '',
    to: email,
    subject: subject,
    html: body,
  })

  console.log(result)
  return result
}

module.exports = {
  sendEmail,
}
