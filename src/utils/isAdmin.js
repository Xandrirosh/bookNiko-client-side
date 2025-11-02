import React from 'react'

const isAdmin = (user) => {
    if (user === 'admin') {
        return true
    }
    return false
}

export default isAdmin