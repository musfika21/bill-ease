import React, { useContext, useState } from 'react';
import { AuthContext } from '../../contexts/AuthContext';
import { FaPen } from 'react-icons/fa';
import { updateProfile } from 'firebase/auth';
import { auth } from '../../firebase.init';
import Swal from 'sweetalert2';
import { toast } from 'react-toastify';
import { IoPersonCircleOutline } from 'react-icons/io5';

const Profile = () => {
    const { user, loading } = useContext(AuthContext);
    const [name, setName] = useState(user?.displayName || '');
    const [photo, setPhoto] = useState(user?.photoURL || '');

    const notify = (message = "Invalid info") => toast(message);

    const handleUpdateInfo = (e) => {
        e.preventDefault();
        const newName = e.target.name.value;
        const newPhoto = e.target.photo.value;

        // If both fields are empty, show error and return
        if (!newName && !newPhoto) {
            notify("Please provide at least one field to update");
            return;
        }

        // Use existing user data as fallback if inputs are empty
        const updatedName = newName || user?.displayName || '';
        const updatedPhoto = newPhoto || user?.photoURL || '';

        updateProfile(auth.currentUser, {
            displayName: updatedName,
            photoURL: updatedPhoto
        })
            .then(() => {
                Swal.fire({
                    position: "top-end",
                    icon: "success",
                    title: "Your profile has been updated",
                    showConfirmButton: false,
                    timer: 1500
                });
                setName(updatedName);
                setPhoto(updatedPhoto);
                e.target.reset();
            })
            .catch((error) => {
                console.error(error);
                notify("Failed to update profile");
            });
    };

    const handleShowUpdateForm = () => {
        // Implement form toggle logic if needed
    };

    const handleNameChange = (e) => setName(e.target.value.trim());
    const handlePhotoChange = (e) => setPhoto(e.target.value.trim());

    return (
        <div className='pt-[88px] sm:pt-[110px] pb-5 w-11/12 mx-auto base-font'>
            <div className="flex flex-col gap-5 items-center bg-base-100 shadow-sm bg-gradient-to-r from-[#4783EC] via-[#E99599] to-[#FCBA5D] px-5 rounded-4xl py-10 md:max-w-lg mx-auto relative">
                <div className="avatar relative">
                    <div className="ring-error w-24 rounded-full ring-3 ring-offset-4">
                        <img src={user?.photoURL || <IoPersonCircleOutline/> } alt="Profile" />
                    </div>
                    <FaPen
                        onClick={handleShowUpdateForm}
                        className='absolute left-20 top-18 text-primary cursor-pointer'
                        size={20}
                    />
                </div>
                <div className="flex flex-col items-center gap-3">
                    <h2 className="card-title text-center">{user?.displayName || 'Anonymous'}</h2>
                    <p className='text-center text-sm'>{user?.email}</p>
                </div>
                {/* Update profile form */}
                <form
                    onSubmit={handleUpdateInfo}
                    className='bg-white/40 p-5 rounded-2xl'
                >
                    <label className="font-medium">Your Name:</label>
                    <input
                        type="text"
                        name='name'
                        className="input bg-transparent mt-2 mb-4"
                        placeholder="Enter your name"
                        defaultValue={user?.displayName || ''}
                        onChange={handleNameChange}
                    /><br />

                    <label className="font-medium">Photo URL:</label>
                    <input
                        type="text"
                        name='photo'
                        className="input bg-transparent mt-2 mb-4"
                        placeholder="Photo URL"
                        defaultValue={user?.photoURL || ''}
                        onChange={handlePhotoChange}
                    /><br />

                    <button
                        type='submit'
                        className='btn btn-info text-white'
                        disabled={!name && !photo}
                    >
                        Save Update
                    </button>
                </form>
            </div>
        </div>
    );
};

export default Profile;