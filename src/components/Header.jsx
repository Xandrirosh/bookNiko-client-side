import React from 'react'

const Header = () => {
    return (
        <div className="bg-gray-900 text-white p-4">
            <div className="flex justify-between items-center">
                <h2 className="text-lg font-semibold">📍 Florida, USA</h2>
            </div>
            <div className="mt-4 bg-red-600 rounded-lg p-4 text-center">
                <p className="text-xl font-bold">Refresh your style</p>
                <p className="text-sm">Get 15% off – <span className="italic">*T&C applied</span></p>
            </div>
        </div>

    )
}

export default Header