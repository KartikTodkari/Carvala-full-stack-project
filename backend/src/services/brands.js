const db = require('../config/db')

const createBrand = async (name, description) => {
  try {
    const statement = `insert into brand (name, description) value (?, ?)`
    const [result] = await db.execute(statement, [name, description])
    return result
  } catch (ex) {
    console.log(ex)
    return null
  }
}

const getAllBrands = async (name, description) => {
  try {
    const statement = `select id, name, description, imageName from brand`
    const [result] = await db.query(statement, [])
    return result
  } catch (ex) {
    console.log(ex)
    return null
  }
}

module.exports = {
  createBrand,
  getAllBrands,
}
