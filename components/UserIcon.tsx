
import React from 'react';

interface UserIconProps {
    imageUrl?: string;
}

const UserIcon: React.FC<UserIconProps> = ({ imageUrl }) => {
    return (
        <div className="w-10 h-10 flex items-center justify-center bg-indigo-500/20 rounded-full border border-indigo-400/30 shadow-glow-purple overflow-hidden">
            {imageUrl ? (
                <img src={imageUrl} alt="User" className="w-full h-full object-cover" />
            ) : (
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-indigo-300" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                </svg>
            )}
        </div>
    );
};

export default UserIcon;