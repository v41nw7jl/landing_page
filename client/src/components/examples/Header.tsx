import Header from '../Header';
import { useState } from 'react';

export default function HeaderExample() {
  const [searchValue, setSearchValue] = useState('');
  
  return (
    <Header 
      onSearchChange={setSearchValue} 
      searchValue={searchValue}
    />
  );
}
