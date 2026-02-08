import React from 'react';
import { useParams } from 'react-router-dom';

const DetailPage = () => {
  const { id } = useParams(); 
  return (
    <div>
      <h1>Детальный просмотр ID: {id}</h1>
    </div>
  );
};

export default DetailPage;