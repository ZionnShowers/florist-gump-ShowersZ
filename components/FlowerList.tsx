"use client";

import { Flowers } from "@/lib/flowers";
import { Flower } from "@/types/flowers";
import Image from "next/image"
import FlowerCard from "./FlowerCard";
// import GenreFilter from "@/components/GenreFilter";
import { FormEvent, useEffect, useState } from "react";


const FlowerList = () => {
    const [flowers, setFlowers] = useState<Flower[]>([])
    const [query, setQuery] = useState("");
    const [genre, setGenre] = useState(""); //Look at Game Night to find out how to make buttons that change the genre value ((AFTERWARDS, find out how to filter))
    const [search, setSearch] = useState("");

    useEffect(() => {
        setFlowers(Flowers)
    }, [])


    const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        setQuery(search);
    }

    // const matches = flowers.filter((flower) =>
    //     flower.genre.includes(query.trim())
    // );

    if (Flowers.length === 0) {
        return <p className="text-zinc-500"> No Flowers came back</p>
    }

    return (
        <div>
            {/* <GenreFilter search={search} setSearch={setSearch} onSubmit={handleSubmit}/> */}
            {/* <p>{matches.length} flowers out of {flowers.length}</p> */}
            <ul className="space-y-2">
                {flowers.map((flower) => (
                    <FlowerCard key={flower.name} name={flower.name} color={flower.color} price={flower.price} />
                ))}
            </ul>
        </div>
    )
};

export default FlowerList