import React, { useContext, useState } from 'react';
import { AuthContext } from '../../contexts/AuthContext';
import { FaPen } from 'react-icons/fa';
import { updateProfile } from 'firebase/auth';
import { auth } from '../../firebase.init';

const Profile = () => {

    const { user, loading } = useContext(AuthContext);
    const [ name, setName ] = useState('');
    const [ photo, setPhoto ] = useState('');
    // console.log(user, loading)

    const handleUpdateInfo = (e) => {
        e.preventDefault();
        const name = e.target.name.value;
        const photo = e.target.photo.value;
        // console.log(name, photo);
        updateProfile(auth.currentUser, {
            displayName: name,
            photoURL: photo
        })
        .then(() =>{
            setName(name);
            setPhoto(photo);
        }).catch(()=>{

        })
    }
    const handleShowUpdateForm = () => {

    }

    return (

        <div className='pt-[88px] sm:pt-[110px] pb-5 w-11/12 mx-auto base-font'>
            <div className="flex flex-col gap-5 items-center bg-base-100 shadow-sm bg-gradient-to-r from-[#4783EC] via-[#E99599] to-[#FCBA5D] px-5 rounded-4xl py-10 md:max-w-lg mx-auto relative">
                <div className="avatar relative">
                    <div className="ring-error w-24 rounded-full ring-3 ring-offset-4">
                        <img src={user?.photoURL} />
                    </div>
                    <FaPen
                        onClick={handleShowUpdateForm}
                        className='absolute left-20 top-18 text-primary cursor-pointer' size={20} />
                </div>
                <div className="flex flex-col items-center gap-3">
                    <h2 className="card-title text-center">{user?.displayName}</h2>
                    <p className='text-center text-sm'>{user?.email}</p>
                </div>
                {/* update profile */}
                <form 
                    onSubmit={handleUpdateInfo}
                    className=' bg-white/40 p-5 rounded-2xl'>
                    <label className="font-medium">Your Name:</label>
                    <input type="text" name='name' className="input bg-transparent mt-2 mb-4" placeholder="Enter your name" /><br />

                    <label className="font-medium">Photo URL:</label>
                    <input type="text" name='photo' className="input bg-transparent mt-2 mb-4" placeholder="Photo url" /><br />
                    
                    <button 
                        type='submit'
                        className='btn btn-info text-white'>Save Update</button>
                </form>
            </div>
        </div>
    );
};

export default Profile;