import { useEffect, useRef, useState } from 'react';
import { Camera, ImagePlus, Scale, ScanSearch, Trash2, Utensils, Upload, Info, ArrowRight } from 'lucide-react';
import './Scanner.css';

const MAX_SIZE=10*1024*1024;
const TYPES=['image/jpeg','image/png','image/webp'];

export default function Scanner(){
  const inputRef=useRef(null);
  const [file,setFile]=useState(null);
  const [preview,setPreview]=useState('');
  const [weight,setWeight]=useState('');
  const [meal,setMeal]=useState('Lunch');
  const [message,setMessage]=useState('');

  useEffect(()=>{
    if(!file){setPreview('');return;}
    const url=URL.createObjectURL(file);setPreview(url);
    return ()=>URL.revokeObjectURL(url);
  },[file]);

  function selectFile(f){
    setMessage('');
    if(!f)return;
    if(!TYPES.includes(f.type)){setMessage('Choose a JPG, PNG, or WEBP image.');return;}
    if(f.size>MAX_SIZE){setMessage('Image size must be 10 MB or less.');return;}
    setFile(f);
  }
  function analyze(e){
    e.preventDefault();
    if(!file||!Number.isFinite(+weight)||+weight<=0){setMessage('Upload a food image and enter its weight in grams.');return;}
    setMessage('Image, weight, and meal are ready. Gemini analysis will be connected after the FastAPI endpoint is implemented.');
  }
  function remove(){setFile(null);if(inputRef.current)inputRef.current.value='';}

  return <main className="scanner-page">
    <header className="scanner-header"><div><p className="scanner-eyebrow">SMART FOOD TRACKING</p><h1>Food <span>Scanner</span></h1><p className="scanner-subtitle">Scan your meal, enter its weight, and understand its nutrition.</p></div><div className="scanner-head-icon"><ScanSearch/></div></header>
    <form className="scanner-grid" onSubmit={analyze}>
      <section className="scanner-card">
        <div className="scanner-heading"><b>01</b><div><h2>Upload food image</h2><p>Use a clear photo with the food visible.</p></div></div>
        {!file?<button type="button" className="scanner-drop" onClick={()=>inputRef.current?.click()}><span className="scanner-upload-icon"><ImagePlus size={28}/></span><strong>Choose a food photo</strong><small>JPG, PNG or WEBP · Up to 10 MB</small><span className="scanner-browse"><Upload size={15}/> Browse image</span></button>:<div className="scanner-preview-box"><img src={preview} alt="Selected food" className="scanner-preview"/><div className="scanner-file-row"><span>{file.name}<small>{(file.size/1048576).toFixed(2)} MB</small></span><button type="button" onClick={remove} aria-label="Remove image"><Trash2 size={17}/></button></div></div>}
        <input ref={inputRef} hidden type="file" accept="image/jpeg,image/png,image/webp" onChange={e=>selectFile(e.target.files?.[0])}/>
        <p className="scanner-camera-hint"><Camera size={16}/> On mobile, choose the camera option to take a food photo.</p>
      </section>
      <section className="scanner-card">
        <div className="scanner-heading"><b>02</b><div><h2>Food details</h2><p>Enter the reading from your weighing machine.</p></div></div>
        <label htmlFor="food-weight">Food weight</label><div className="scanner-input"><Scale size={18}/><input id="food-weight" type="number" min="1" max="10000" step="1" placeholder="Enter weight" value={weight} onChange={e=>{setWeight(e.target.value);setMessage('')}} required/><span>grams (g)</span></div>
        <p className="scanner-hint">Enter food weight only, excluding the plate or container.</p>
        <label htmlFor="scanner-meal">Meal</label><div className="scanner-input"><Utensils size={17}/><select id="scanner-meal" value={meal} onChange={e=>setMeal(e.target.value)}><option>Breakfast</option><option>Lunch</option><option>Evening Snack</option><option>Dinner</option></select></div>
        <div className="scanner-info"><Info size={17}/><p>Nutrition values are estimates. Food type and preparation method can affect the result.</p></div>
        <button className="scanner-analyze" disabled={!file||!weight||+weight<=0} type="submit">Analyze food <ArrowRight size={17}/></button>
      </section>
    </form>
    {message&&<div className="scanner-message" role="status"><Info size={17}/><p>{message}</p></div>}
    <section className="scanner-results-placeholder"><ScanSearch size={20}/><div><h3>Nutrition results will appear here</h3><p>After analysis, review the food, adjust its weight, see calories and macros, then save it to your Diary.</p></div></section>
  </main>;
}
