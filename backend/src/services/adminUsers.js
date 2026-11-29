const db = require('../config/db')
const cryptoJs = require('crypto-js')

const registerAdminUser = async (firstName, lastName, email, password, phone) => {
  try {
    // encrypt the password
    const encryptedPassword = String(cryptoJs.SHA256(password))

    const statement = `insert into adminUser (firstName, lastName, email, password, phone) value (?, ?, ?, ?, ?)`
    const [result] = await db.execute(statement, [firstName, lastName, email, encryptedPassword, phone])
    return result
  } catch (ex) {
    console.log(ex)
    return null
  }
}

const loginAdminUser = async (email, password) => {
  try {
    // encrypt the password
    const encryptedPassword = String(cryptoJs.SHA256(password))

    // statement to check if user exists
    const statement = `select id, firstName, lastName, email, phone from adminUser where email = ? and password = ?`
    const [result] = await db.query(statement, [email, encryptedPassword])
    if (result.length == 0) {
      // user does not exist
      return null
    } else {
      // user exists
      return result[0]
    }
  } catch (ex) {
    console.log(ex)
    return null
  }
}

const getAdminUserProfile = async (id) => {
  const statement = `select id, firstName, lastName, email, phone from adminUser where id = ? `
  const [result] = await db.query(statement, [id])
  if (result.length == 0) {
    // user does not exist
    return null
  } else {
    // user exists
    return result[0]
  }
}

module.exports = {
  registerAdminUser,
  loginAdminUser,
  getAdminUserProfile,
}
