'use client'

import { useRef } from 'react'
import Form from 'next/form'

export default function AddEntryForm() {
    const dateRef = useRef(null)

    const submitEntry = (formData: FormData) => {
        console.log('submit', formData)
    }

    return (
        // <form className="flex flex-col items-start">
        //     <input name="date" type="date" className="bg-white" ref={dateRef} />
        //     <select name="category" className="bg-white">
        //         <option>category1</option>
        //         <option>category2</option>
        //         <option>category3</option>
        //         <option>category4</option>
        //         <option>category5</option>
        //     </select>
        //     <div className="flex gap-2">
        //         <label htmlFor="category">tag1</label>
        //         <input className="bg-white" type="checkbox" />
        //         <label htmlFor="category">tag2</label>
        //         <input className="bg-white" type="checkbox" />
        //         <label htmlFor="category">tag3</label>
        //         <input className="bg-white" type="checkbox" />
        //         <label htmlFor="category">tag4</label>
        //         <input className="bg-white" type="checkbox" />
        //     </div>
        //     <input name="name" className="bg-white" />
        //     <button onClick={() => console.log(dateRef.current)} type="button">
        //         submit
        //     </button>
        // </form>
        <Form action={submitEntry}>
            <input name="category" />
            <button type="submit">Submit</button>
        </Form>
    )
}
