import FlowerList from '@/components/FlowerList';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import Link from 'next/link';
import React from 'react'

interface Service {
    name: string;
    time: string;
    price: string;
}


const page = () => {
    return (
        <main className="p-8 w-2xl m-auto ">



            <FlowerList/>
        </main>
    )
}

export default page