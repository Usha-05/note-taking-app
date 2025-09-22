import React, {useState, useMemo} from 'react';
import debounce from 'lodash.debounce';

export default function SearchBar({ onSearch }){
  const [val, setVal] = useState('');
  const debounced = useMemo(()=> debounce((v)=> onSearch(v), 400), [onSearch]);

  function handleChange(e){
    setVal(e.target.value);
    debounced(e.target.value);
  }

  return (
    <div className="search">
      <input value={val} onChange={handleChange} placeholder="Search notes by title, content, tags..." />
    </div>
  );
}
