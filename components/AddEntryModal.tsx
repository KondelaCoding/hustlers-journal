import AddEntryForm from './AddEntryForm'

export default function AddEntryModal() {
    return (
        <div className="fixed top-0 left-0 bg-black/50 w-full h-full p-10">
            <div className="border border-white rounded bg-red-400">
                <h1>So you want to add an expense</h1>
                <p>Here you go :)</p>
                <AddEntryForm />
            </div>
        </div>
    )
}
