'use client';

import { useEffect } from "react";

export default function Error({ error, reset }) {

    useEffect(() => {
        console.error("An error occurred while loading the author page.", error);
    }, [error]);

    return (
        <div>
            <h2 className="text-2xl font-bold mb-4">Something went wrong!</h2>
            <p className="mb-4">{error.message}</p>
            <button className="px-4 py-2 bg-blue-600 text-white rounded" onClick={() => reset()}>
                Try again
            </button>
        </div>
    );
}