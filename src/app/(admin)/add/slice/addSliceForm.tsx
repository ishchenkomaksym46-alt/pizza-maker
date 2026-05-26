'use client'

import {useState} from "react";
import {SliceDataType} from "@/types/types";

const createEmptySlice = (): SliceDataType => ({
    name: "",
    description: "",
    price: "",
    image: null
});

export default function AddSliceForm() {
    const [sliceData, setSliceData] = useState<SliceDataType[]>([createEmptySlice()]);

    const addNewSlice = () => {
        setSliceData((prev) => [...prev, createEmptySlice()]);
    }

    const updateSlice = <K extends keyof SliceDataType>(
        index: number,
        field: K,
        value: SliceDataType[K],
    ) => {
        setSliceData((prev) =>
            prev.map((slice, sliceIndex) =>
                sliceIndex === index ? {...slice, [field]: value} : slice
            )
        );
    }

    const deleteSlice = (index: number) => {
        setSliceData((prev => prev.filter((_, sliceIndex) => sliceIndex !== index)))
    }



    return (
        <div>
            <form>
                {sliceData.map((slice, index) => (
                    <div key={index}>
                        <div>
                            <label htmlFor={`name-${index}`}>Name:</label>
                            <input
                                type="text"
                                id={`name-${index}`}
                                name="name"
                                value={slice.name}
                                onChange={(e) => updateSlice(index, "name", e.target.value)}
                            />
                        </div>
                        <div>
                            <label htmlFor={`description-${index}`}>Description:</label>
                            <input
                                type="text"
                                id={`description-${index}`}
                                name="description"
                                value={slice.description}
                                onChange={(e) => updateSlice(index, "description", e.target.value)}
                            />
                        </div>
                        <div>
                            <label htmlFor={`price-${index}`}>Price:</label>
                            <input
                                type="number"
                                id={`price-${index}`}
                                name="price"
                                step="0.01"
                                value={slice.price}
                                onChange={(e) => updateSlice(index, "price", e.target.value)}
                            />
                        </div>
                        <div>
                            <label htmlFor={`image-${index}`}>Image:</label>
                            <input
                                type="file"
                                id={`image-${index}`}
                                name="image"
                                accept="image/*"
                                onChange={(e) => updateSlice(index, "image", e.target.files?.[0] ?? null)}
                            />
                        </div>
                        <button type="button" onClick={() => deleteSlice(index)}>Delete This Slice</button>
                    </div>
                ))}
                <button type="button" onClick={addNewSlice}>Add Another Slice</button>
                <button type="submit">Add Slice</button>
            </form>
        </div>
    )
}
