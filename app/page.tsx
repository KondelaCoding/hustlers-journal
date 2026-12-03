import AddEntryButton from '@/components/AddEntryButton'
import AddEntryModal from '@/components/AddEntryModal'

export default function Page() {
    return (
        <>
            <AddEntryModal />
            <h1 className="text-2xl">Hustlers Journal</h1>
            <AddEntryButton />
        </>
    )
}
