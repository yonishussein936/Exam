import React from 'react'

const Community = () => {
  return (
    <section className='bg-gray-50 py-16 px-10 text-center'>
        <h3 className='text-3xl font-semibold mb-4'>
              Manage your entire community <br /> in a single system
        </h3>
        <p className='text-gray-500 mb-10'>Who is Nextcent suitable for?</p>
        <div className='grid grid-cols-1 md:grid-cols-3 gap-8'>
            <div className='bg-white p-6 shadow rounded'>
                <h4 className='font-semibold text-xl mb-2'>Membership Organisations</h4>
                <p className='text-gray-500'>Our membership management software provides full automation of membership renewals and payments</p>
            </div>

            
        <div className='bg-white p-6 shadow rounded '>
            <h4 className='font-semibold text-xl mb-2 '>National Associations</h4>
            <p className='text-gray-500'>Our membership management software provides full automation of membership renewals and payments</p>

        </div>

        <div className='bg-white p-6 shadow rounded '>
            <h4 className='font-semibold text-xl mb-2 '>Clubs And Groups</h4>
            <p className='text-gray-500'>Our membership management software provides full automation of membership renewals and payments</p>

        </div>

        
        </div>

      
    </section>
   
  )
}

export default Community