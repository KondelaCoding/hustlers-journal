'use client'

export default function AddEntryButton() {
    const addEntry = () => {
        console.log('Entry added')
        console.log('Show modal')
    }
    return (
        <button
            className="bg-white rounded text-black px-5 py-2 mx-auto"
            onClick={addEntry}
        >
            +
        </button>
    )
}
