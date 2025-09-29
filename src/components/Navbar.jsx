import React, { useState, useRef } from 'react'
import { items } from "../utils/contants";
import { Lun } from "../utils/contants";
import '../styles/Navbar.css';



export const Navbar = () => {
  const [isAudioPlaying, setIsAudioPlaying] = useState(false);
  const [activeItem, setActiveItem] = useState(items[0]);
  const [itemsList, setItemsList] = useState(items);
  const [activeLanguage, setActiveLanguage] = useState(Lun[0]);
  const [languagesList, setLanguagesList] = useState(Lun);
  const audioRef = useRef(null);

  const toggleAudio = async () => {
    if (audioRef.current) {
      if (isAudioPlaying) {
        audioRef.current.pause();
        setIsAudioPlaying(false);
      } else {
        try {
          await audioRef.current.play();
          setIsAudioPlaying(true);
        } catch (error) {
          console.log('Audio play failed:', error);
          // Some browsers require user interaction before playing audio
          setIsAudioPlaying(false);
        }
      }
    }
  };

  const handleItemClick = (clickedItem) => {
    // Move clicked item to index 0
    const newItemsList = itemsList.filter(item => item !== clickedItem);
    newItemsList.unshift(clickedItem);
    
    // Update state
    setItemsList(newItemsList);
    setActiveItem(clickedItem);
  };

  const handleLanguageClick = (clickedLanguage) => {
    // Move clicked language to index 0
    const newLanguagesList = languagesList.filter(lang => lang !== clickedLanguage);
    newLanguagesList.unshift(clickedLanguage);
    
    // Update state
    setLanguagesList(newLanguagesList);
    setActiveLanguage(clickedLanguage);
  };

  return (
    <>
      <audio 
        ref={audioRef} 
        loop 
        preload="metadata"
        controls={false}
      >
        <source src="/Sounds/_HtBUOKwxsw.mp3" type="audio/mpeg" />
        Your browser does not support the audio element.
      </audio>
    <div className='navbar-main'>
        {/* Right side */}
        <div className='right-section'>
            <h1 className='Logo'>Logo </h1>
        </div>

        {/* Left side */}
        
        <div className='Left-section'>

            <nav>
            <ul className='first-menue'>
                 <li className='Items-main'>
                     <button className='main-button'>
                     {activeItem}
                     </button>
                     <ul className='list-buttons'>
                         {itemsList.map((item, index) => (
                             <li 
                                 key={index}
                                 onClick={() => handleItemClick(item)}
                                 className={item === activeItem ? 'active' : ''}
                             >
                                 {item}
                             </li>
                         ))}
                     </ul>
                     </li>

                <li className='Lunguge'>
                    <button className='main-lung'>
                    {activeLanguage}
                    </button>
                     <ul className='list-lungs'>
                         {languagesList.map((language,index)=>(
                             <li 
                                 key={index}
                                 onClick={() => handleLanguageClick(language)}
                                 className={language === activeLanguage ? 'active' : ''}
                             > 
                                 {language} 
                             </li>
                         ))}
                     </ul>
                </li>

                <li className='audio-button-container'>
                    <button 
                        className={`audio-button ${isAudioPlaying ? 'playing' : 'paused'}`}
                        onClick={toggleAudio}
                    >
                        <div className="audio-icon">
                            <div className="sound-wave"></div>
                            <div className="sound-wave"></div>
                            <div className="sound-wave"></div>
                        </div>
                    </button>
                </li>
            </ul>
            </nav>

            


        </div>


    </div>
    </>
  )
}
