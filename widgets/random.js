'use client'

import {Button, Title} from "../shared/ui";
import Image from "next/image";
import picture from '../img/LoadingBlurDog.jpg';
import {useState, useEffect} from 'react';


export const Random = () => {
    const [imageSrc, setImageSrc] = useState(picture);
    const [loading, setLoading] = useState(true);
    const [trigger, setTrigger] = useState(0);
    const [typeBreed, settypeBreed] = useState("Ваша собака");

        useEffect(()=>{
        if(trigger>0){
        const fetchImage = async () =>{
            try{
                const response = await fetch(`https://dog.ceo/api/breeds/image/random`);
                const data = await response.json();
                console.log(data.message);
                setImageSrc(data.message);
                const typeBreed = data.message.split("/");
                settypeBreed(typeBreed[4]);
            } catch (error) {
                console.error('Error', error);
            } finally{
                setLoading(false);
            }
        };
        fetchImage();
        }
    }, [trigger]);

    const HandleClick = () =>{
        setTrigger(prev => prev + 1);
    }

    return (
        <div className="mt-24">
            <Title children="Пора завести"/>
            <div className="flex items-end justify-between">
                <h2 className="font-[Inter] font-black text-[120px] lowercase text-[#222733]">Собака</h2>
                <Button children="Случайная собака" func={()=> HandleClick()}></Button>
            </div>
            <div className="bg-gray-100 p-6 rounded-[50px] flex items-center justify-between my-12">
                <div className="flex flex-col items-start">
                    <span className="text-[#222733] font-[Montserrat] text-2xl font-semibold">Ваша собака</span>
                    <p className="text-[#222733] font-[Inter] text-4xl font-black">{typeBreed}</p>
                </div>
                <Image className="w-[178px] h-[161px] rounded-[50px]" src={imageSrc} alt="placeholder dog" width={178} height={161}/>
            </div>
        </div>
    )
}