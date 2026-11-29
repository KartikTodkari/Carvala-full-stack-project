const db = require('../config/db')
const cryptoJs = require('crypto-js')

const registerUser = async (firstName, lastName, email, password, phone) => {
  try {
    // encrypt the password
    const encryptedPassword = String(cryptoJs.SHA256(password))

    const statement = `insert into user (firstName, lastName, email, password, phone) value (?, ?, ?, ?, ?)`
    const [result] = await db.execute(statement, [firstName, lastName, email, encryptedPassword, phone])
    return result
  } catch (ex) {
    console.log(ex)
    return null
  }
}

const loginUser = async (email, password) => {
  // encrypt the password
  const encryptedPassword = String(cryptoJs.SHA256(password))

  // create statement
  const statement = `select id, firstName, lastName, email, phone from user where email = ? and password = ?`
  const [result] = await db.query(statement, [email, encryptedPassword])
  if (result.length == 0) {
    // user does not exist
    return null
  } else {
    return result[0]
  }
}

const getProfile = async (id) => {
  // create statement
  const statement = `select firstName, lastName, email, phone from user where id = ?`
  const [result] = await db.query(statement, [id])
  if (result.length == 0) {
    // user does not exist
    return null
  } else {
    return result[0]
  }
}

module.exports = {
  registerUser,
  loginUser,
  getProfile,
}
