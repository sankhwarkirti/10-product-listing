import React from 'react';
import { createRoot } from 'react-dom/client';
import Products from './Products';

const data = [
  {id:1,name:'Apple',price:100},
  {id:2,name:'Banana',price:20},
  {id:3,name:'Carrot',price:40},
  {id:4,name:'Dates',price:150},
];

const root = createRoot(document.getElementById('root'));
root.render(<Products data={data} />);
