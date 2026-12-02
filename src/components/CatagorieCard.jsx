import React from 'react'
import { Link } from 'react-router'
import noImg from '../assets/noImage.jpg'

export const CatagorieCard = ({ id, name, thumbnail }) => {

    //const handleImageError=(e)=>e.target.src='noImage.jpg'
    const handleImageError=(e)=>e.target.src=noImg

    return (
        <Link to={`/products/${id}`}>
            <div className="card bg-base-100 image-full h-64 shadow-sm">
                <figure>
                    <img  className="w-full h-full object-cover" src={thumbnail} alt={name} onError={handleImageError} />
                </figure>
                <div className="card-body justify-end">
                    <h2 className="card-title uppercase text-fuchsia-300 text-xl">{name}</h2>                 
                    <div className="card-actions justify-end">
                        <button className="btn bg-slate-200 text-gray-900">Termékek megtekintése →</button>
                    </div>
                </div>
            </div>
        </Link>
    )
}


