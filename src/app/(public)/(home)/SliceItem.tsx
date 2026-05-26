'use client'

import {SlicesType} from "@/types/types";
import Image from "next/image"
import {useState} from "react";

export default function SliceItem({ slice }: { slice: SlicesType }) {
    const [isAdded, setIsAdded] = useState<boolean>(false);
    const [quantity, setQuantity] = useState<number>(0);

    return (
        <div>
            <Image src={slice.imageUrl} alt={slice.name} width={200} height={200} />
            <h3>{slice.name}</h3>
            <p>{slice.description}</p>
            <p>${slice.price.toFixed(2)}</p>
            {!isAdded ? (
                <button onClick={() => setIsAdded(true)}>Add to Cart</button>
            ) : (
                <>
                    <button onClick={() => setQuantity(quantity + 1)}>+</button>
                    <span>{quantity}</span>
                    <button onClick={() => setQuantity(Math.max(0, quantity - 1))}>-</button>
                </>
            )}
        </div>
    )
}