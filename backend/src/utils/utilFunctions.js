function createResult(error, data) {
  if (error) {
    return { status: 'error', error }
  } else {
    return { status: 'success', data }
  }
}

function createSuccess(data) {
  return { status: 'success', data }
}

function createError(error) {
  return { status: 'error', error }
}

module.exports = {
  createResult,
  createSuccess,
  createError,
}
