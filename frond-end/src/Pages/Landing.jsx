import React, { useEffect, useState } from 'react';
import Header from '../Components/Header';
import Card from '../Components/Card';
import Footer from '../Components/Footer';
import axiosInstance from '../Services/AxiosConfig';

function Landing() {
  const [data, setData] = useState([]);

  const getToken = () => {
    const token = localStorage.getItem('token');

    return {
      headers: {
        authorization: `Bearer ${token}`,
      },
    };
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axiosInstance.get('/products', getToken());

        if (response.status === 200) {
          setData(response.data.products);
        }
      } catch (error) {
        console.log('Error:', error.response?.data);
        console.log('Status:', error.response?.status);
      }
    };

    fetchData();
  }, []);
  return (
    <div>
      <Header />
      {data.map((item)=>(<Card key={item._id} product={item}/>))}
      <Footer />
    </div>
  );
}

export default Landing;
