import './style.css';
import {useEffect} from 'react';
import axios from 'axios';

function ComponentforTailwind() {
  useEffect(() => {
    // This effect ru
    // ns once on mount
    axios.get()
    console.log('Component mounted');

  }, []);

  return (
    <div className="border-2">
      <h1 className="text-3xl font-bold underline">
        Hello world!
      </h1>
    </div>
  );
}

export default ComponentforTailwind;    