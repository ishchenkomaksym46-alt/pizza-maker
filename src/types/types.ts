export interface SlicesType {
    id: string,
    name: string,
    description: string,
    price: number,
    imageUrl: string,
}

export interface SliceDataType {
    name: string,
    description: string,
    price: string,
    image: File | null,
}