import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

function Actdata() {
  const [greeting, setGreeting] = useState('');
  const [accountNumber, setAccountNumber] = useState(null);
  const navigate = useNavigate();
  const isAuthenticated = localStorage.getItem('isAuthenticated') === 'true';
  const userData = JSON.parse(localStorage.getItem('user') || '{}');

  // Function to mask account number
  const maskAccountNumber = (accNo) => {
    if (!accNo) return null;
    const lastFour = accNo.slice(-4);
    const maskedPart = 'X'.repeat(accNo.length - 4);
    return `${maskedPart}${lastFour}`;
  };

  // Debug log to check user data
  useEffect(() => {
    console.log('Current user data:', userData);
    console.log('Raw user data from localStorage:', localStorage.getItem('user'));
    console.log('Is authenticated:', isAuthenticated);

    // Get account number from user data
    const accNo = userData?.accountNo;
    console.log('Account number from user data:', accNo);
    setAccountNumber(accNo);
  }, [userData, isAuthenticated]);

  useEffect(() => {
    const updateGreeting = () => {
      const hour = new Date().getHours();
      let timeGreeting = '';
      
      if (hour >= 5 && hour < 12) {
        timeGreeting = 'Good Morning';
      } else if (hour >= 12 && hour < 17) {
        timeGreeting = 'Good Afternoon';
      } else if (hour >= 17 && hour < 21) {
        timeGreeting = 'Good Evening';
      } else {
        timeGreeting = 'Good Night';
      }
      
      setGreeting(timeGreeting);
    };

    updateGreeting();
    const interval = setInterval(updateGreeting, 60000);
    return () => clearInterval(interval);
  }, [isAuthenticated, navigate]);

  if (!isAuthenticated) {
    console.log('Not authenticated, returning null');
    return null;
  }

  const maskedAccountNumber = maskAccountNumber(accountNumber);

  return (
    <div className='flex justify-between'>
      <div className='userss mt-12 p-10'>
        <div className='bg-white p-6 rounded-lg mt-12 shadow-lg'>
          <h1 className='text-3xl font-bold text-blue-800 mt-10'>
            Hello {userData?.fullname?.split(' ')[0] || 'User'} <span className='text-green-600'>{greeting}</span>
          </h1>
        </div>
      </div>

      <div className='userss mt-12 p-10'>
        <div className='bg-white p-6 rounded-lg shadow-lg'>
          <h1 className='text-2xl font-bold text-blue-800'>
            Savings Account
          </h1>
          {maskedAccountNumber ? (
            <p className='mt-4 text-lg text-gray-700'>
              Account Number: <span className='font-mono font-bold'>{maskedAccountNumber}</span>
            </p>
          ) : (
            <p className='mt-4 text-red-600'>
              Account number not available
            </p>
          )}
        </div>
      </div>
    </div>
  )
}

export default Actdata;


