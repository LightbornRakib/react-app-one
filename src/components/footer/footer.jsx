import React from 'react';

const footer = () => {
    return (
        <div className='text-white bg-black grid p-8 gap-4'>
            <div className='xl:grid xl:grid-cols-5 justify-center p-4 gap-8 grid'>


                <div className='w-full'>
                    <p className='text-whhite text-2xl font-bold'>CS - Ticket System</p>
                    <p className='text-white'> Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. </p>
                </div>
                <div className='w-full'>

                    <p className='text-white font-bold'>Company</p>
                    <p>About Us</p>
                    <p>Our Mission</p>
                    <p>Contact</p>

                </div>
                <div className='w-full'>
                    <p className='text-white font-bold'>Services</p>
                    <p>Products and Services</p>
                    <p>Customer Services</p>
                    <p>Download Apps</p>
                </div>
                <div className='w-full'>

                    <p className='text-white font-bold'>Information</p>
                    <p>Privacy Policy</p>
                    <p>Terms of Service</p>
                    <p>Join Us</p>
                </div>
                <div className='w-full'><p className='text-white font-bold'>Social Links</p>
                    <p><i className="fa-brands fa-facebook"></i>Facebook</p>
                    <p><i className="fa-brands fa-twitter"></i>Twitter</p>
                    <p><i className="fa-brands fa-instagram"></i>Instagram</p>
                    <p><i className="fa-brands fa-linkedin"></i>LinkedIn</p>
                </div>

            </div>


            <div className='text-center'>
                <i className="fa-solid fa-copyright"></i> 2025 CS - Ticket System. All rights reserved.
            </div>
        </div>
    );
};

export default footer;