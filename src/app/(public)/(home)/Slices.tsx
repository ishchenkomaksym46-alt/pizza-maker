'use client'

import {useEffect, useState} from "react";
import {api} from "@/config/api";
import {SlicesType} from "@/types/types";
import SliceItem from "@/app/(public)/(home)/SliceItem";

export default function Slices() {
    const [slices, setSlices] = useState<SlicesType[]>([]);

    useEffect(() => {
        const getSlices = async () => {
            const response = await api.get('/slices');

            setSlices(response.data);
        }

        getSlices();
    }, []);

    return(
        <div>
            {slices.map((slice) => <SliceItem slice={slice} key={slice.id} />)}
        </div>
    )
}